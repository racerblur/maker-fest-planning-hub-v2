import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import { exportJWK, generateKeyPair, SignJWT } from 'jose';
import app from '../dist/maker_fest_planning_hub_v2_staging/index.js';

test('CMS publishing, roles, CRUD, archive, audit and public data boundaries', async () => {
  const sql = new DatabaseSync(':memory:');
  sql.exec('PRAGMA foreign_keys=ON');
  for (const migration of ['0001_initial.sql', '0002_cms.sql', '0003_recruitment.sql']) {
    sql.exec(readFileSync(new URL('../migrations/' + migration, import.meta.url), 'utf8'));
  }
  assert.equal(sql.prepare('SELECT count(*) AS count FROM committees').get().count, 8);
  assert.equal(sql.prepare('SELECT count(*) AS count FROM activities').get().count, 5);

  function prepare(query, args = []) {
    return {
      bind: (...values) => prepare(query, values),
      first: async () => sql.prepare(query).get(...args) ?? null,
      all: async () => ({ results: sql.prepare(query).all(...args) }),
      run: async () => ({ meta: sql.prepare(query).run(...args) }),
    };
  }
  const domain = 'https://test.cloudflareaccess.com';
  const host = 'https://maker.test';
  const audience = 'cms-test';
  const env = { DB: { prepare }, ACCESS_TEAM_DOMAIN: domain, ACCESS_AUD: audience, TURNSTILE_SECRET:'test-secret', TURNSTILE_SITE_KEY:'test-key' };
  const { privateKey, publicKey } = await generateKeyPair('RS256');
  const key = await exportJWK(publicKey);
  key.kid = 'test-key';
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (request, options) => {
    if(String(request)==='https://challenges.cloudflare.com/turnstile/v0/siteverify') return Response.json({success:options.body.get('response')==='valid',hostname:'racerblur.github.io',action:'recruitment'});
    assert.equal(String(request), domain + '/cdn-cgi/access/certs');
    return Response.json({ keys: [key] });
  };
  async function jwt(email, aud = audience, expiration = '5m') {
    return new SignJWT({ email }).setProtectedHeader({ alg: 'RS256', kid: 'test-key' })
      .setIssuer(domain).setAudience(aud).setExpirationTime(expiration).sign(privateKey);
  }
  try {
    const admin = await jwt('admin@example.com');
    const editor = await jwt('editor@example.com');
    const other = await jwt('other@example.com');
    sql.exec("INSERT INTO cms_users(email,role) VALUES('admin@example.com','admin'),('editor@example.com','editor')");
    const get = (path, token) => app.request(host + path, token ? { headers: { 'Cf-Access-Jwt-Assertion': token } } : {}, env);
    const post = (path, values, token = admin, origin = host) => app.request(host + path, {
      method: 'POST',
      headers: { Origin: origin, 'Cf-Access-Jwt-Assertion': token },
      body: new URLSearchParams(values),
    }, env);
    assert.equal((await get('/admin')).status, 401);
    assert.equal((await get('/admin/')).status, 401);
    assert.equal((await get('/admin/tasks', 'invalid')).status, 401);
    assert.equal((await get('/admin/tasks', await jwt('admin@example.com', 'wrong'))).status, 401);
    assert.equal((await get('/admin/tasks', await jwt('admin@example.com', audience, '1s ago'))).status, 401);
    assert.equal((await get('/admin/tasks', other)).status, 403);
    assert.equal((await get('/admin/audit', editor)).status, 403);
    assert.equal((await get('/admin/access', editor)).status, 404);
    const privatePage = await get('/admin', admin);
    assert.equal(privatePage.status, 200);
    assert.match(privatePage.headers.get('Cache-Control'), /no-store/);
    assert.equal((await post('/admin/tasks/new', {}, admin, 'https://unrelated.test')).status, 403);

    const origin = 'https://racerblur.github.io';
    const id = crypto.randomUUID();
    const data = {name:'Synthetic <script> application',email:'example@example.com',ageGroup:'18 or older',volunteerRoles:['Welcome desk and check-in'],availability:['Event setup'],consent:true};
    const submit=(overrides={},sender=origin)=>app.request(host+'/api/applications',{method:'POST',headers:{Origin:sender,'Content-Type':'application/json'},body:JSON.stringify({id,type:'volunteer',data,token:'valid',...overrides})},env);
    assert.equal((await submit({},'https://other.test')).status,403);
    assert.equal((await submit({token:'invalid'})).status,403);
    assert.equal((await submit({data:{...data,consent:false}})).status,400);
    assert.equal((await submit()).status,201);
    assert.equal((await submit()).status,201);
    assert.equal(sql.prepare('SELECT count(*) AS count FROM recruitment_applications').get().count,1);
    assert.equal((await submit({data:{...data,name:'Changed'}})).status,409);
    const requiredByType = {
      maker:{title:'Synthetic maker',format:['Hands-on workshop'],concept:'Synthetic',publicDescription:'Synthetic',experience:'Synthetic',duration:'30 minutes',staff:'2',bringing:'1',sales:'No',fees:'No'},
      sponsor:{orgType:'Business',contribution:['In-kind services']},
      leadership:{experience:'Synthetic',committees:['Programming & education'],position:'Committee chair',goals:'Synthetic',availability:'1–2 hours a week'},
    };
    for (const [type, fields] of Object.entries(requiredByType)) {
      const recordId=crypto.randomUUID();
      assert.equal((await submit({id:recordId,type,data:{name:'Synthetic '+type,email:'example@example.com',consent:true,...fields}})).status,201,type);
      assert.match(await (await get('/admin/applications/'+recordId,editor)).text(),new RegExp('Synthetic '+type));
    }
    assert.equal(sql.prepare('SELECT count(*) AS count FROM recruitment_applications').get().count,4);
    const config=await app.request(host+'/api/applications',{headers:{Origin:origin}},env);
    assert.equal(config.status,200);
    assert.deepEqual(await config.json(),{siteKey:'test-key'});
    assert.equal((await app.request(host+'/api/applications',{headers:{Origin:origin}},{...env,TURNSTILE_SECRET:undefined})).status,503);
    assert.equal((await get('/admin/applications')).status,401);
    assert.equal((await get('/admin/applications',other)).status,403);
    assert.match(await (await get('/admin/applications/'+id,editor)).text(),/&lt;script&gt;/);
    assert.equal((await post('/admin/applications/'+id,{status:'In review',owner:'Organizer',notes:'Test',revision:'1'},editor)).status,303);
    assert.equal((await post('/admin/applications/'+id,{status:'New',owner:'',notes:'',revision:'1'},editor)).status,409);
    assert.equal(sql.prepare('SELECT count(*) AS count FROM audit_log WHERE record_id=?').get(id).count,1);
    assert.doesNotMatch(await (await get('/')).text(),/Synthetic/);
    const draft = { title: '<script>draft</script>', description: 'Draft summary', body: 'Draft body', display_order: '50' };
    const preview = await post('/admin/content/new', { ...draft, operation: 'preview' }, editor);
    assert.match(await preview.text(), /&lt;script&gt;draft&lt;\/script&gt;/);
    assert.equal((await post('/admin/content/new', { ...draft, operation: 'publish' }, editor)).status, 403);
    assert.equal((await post('/admin/content/new', draft, editor)).status, 303);
    assert.doesNotMatch(await (await get('/')).text(), /Draft body/);
    const content = sql.prepare('SELECT id FROM content_sections WHERE title=?').get(draft.title);
    const path = '/admin/content/' + content.id;
    assert.equal((await post(path, { ...draft, operation: 'publish', revision: '0' })).status, 303);
    assert.match(await (await get('/')).text(), /Draft body/);
    assert.equal((await post(path, { ...draft, body: 'Unpublished edit', revision: '1' }, editor)).status, 303);
    assert.doesNotMatch(await (await get('/')).text(), /Unpublished edit/);
    assert.equal((await post(path, { ...draft, revision: '1' })).status, 409);
    assert.equal((await post(path, { operation: 'archive', revision: '2' })).status, 422);
    assert.equal((await post(path, { operation: 'archive', revision: '2', confirm: 'yes' })).status, 303);
    assert.doesNotMatch(await (await get('/')).text(), /Draft body/);

    const samples = [
      ['committees', 'committees', { name:'Test committee',lead_name:'Chair',cochair:'Co-chair',responsibilities:'Plan',deliverable:'Agenda',progress:'Started',status:'active' }],
      ['members', 'committee_members', { committee_id:'1', name:'Test member', responsibilities:'Plan' }],
      ['partners', 'partners', { name:'Test partner',category:'school',website:'',owner:'',status:'prospect',notes:'Private notes',follow_up:'2027-01-01' }],
      ['contacts', 'partner_contacts', { partner_id:'1',name:'Test contact',position:'',email:'private@example.com',phone:'',notes:'Private notes' }],
      ['sponsors', 'sponsors', { name:'Test sponsor',contact:'',email:'',category:'Gold',contribution_type:'financial',contribution:'',value_cents:'12000',value_status:'estimated',status:'prospect',follow_up:'',owner:'',notes:'Private notes' }],
      ['volunteers', 'volunteers', { name:'Test volunteer',email:'private@example.com',phone:'',availability:'Sunday',assignment:'',committee_id:'1',status:'interested' }],
      ['tasks', 'tasks', { title:'Test task',description:'',owner:'Test member',committee_id:'1',due_date:'2027-05-01',status:'blocked' }],
    ];
    for (const [area, table, fields] of samples) {
      const base = '/admin/' + area;
      assert.equal((await post(base + '/new', fields)).status, 303, area + ' create');
      const item = sql.prepare('SELECT id FROM ' + table + ' ORDER BY id DESC LIMIT 1').get();
      assert.equal((await get(base + '/' + item.id, admin)).status, 200, area + ' read');
      assert.equal((await post(base + '/' + item.id, { ...fields, revision:'0' })).status, 303, area + ' update');
      assert.equal((await post(base + '/' + item.id, { operation:'archive',revision:'1',confirm:'yes' })).status, 303, area + ' archive');
      assert.equal((await post(base + '/' + item.id, { operation:'restore',revision:'2',confirm:'yes' })).status, 303, area + ' restore');
    }
    assert.match(await (await get('/admin/tasks?status=blocked', admin)).text(), /Test task/);
    assert.doesNotMatch(await (await get('/admin/tasks?status=completed', admin)).text(), /Test task/);
    const activity = { name:'Test workshop',activity_type:'workshop',category:'Making',description:'Public description',
      presenter:'Presenter',organization:'Maker group',location:'Hall A',duration_minutes:'30',starts_at:'2027-05-01T09:00',
      coordinator:'Private coordinator',status:'scheduled',is_public:'1' };
    assert.equal((await post('/admin/activities/new', activity, editor)).status, 422);
    assert.equal((await post('/admin/activities/new', { ...activity,status:'approved' })).status, 303);
    assert.doesNotMatch(await (await get('/schedule')).text(), /Test workshop/);
    const scheduled = sql.prepare('SELECT id FROM activities WHERE name=?').get(activity.name);
    assert.equal((await post('/admin/schedule/' + scheduled.id, { ...activity,revision:'0' })).status, 303);
    for (const route of ['/programming','/schedule']) {
      const html = await (await get(route)).text();
      assert.match(html, /Test workshop/);
      assert.doesNotMatch(html, /Private coordinator|Robotics &amp; Engineering|private@example.com/);
    }
    assert.equal((await post('/admin/schedule/' + scheduled.id, { ...activity,status:'canceled',revision:'1' })).status, 303);
    assert.doesNotMatch(await (await get('/schedule')).text(), /Test workshop/);
    assert.equal(sql.prepare("SELECT count(*) AS count FROM audit_log WHERE action='archive'").get().count, 8);
    assert.match(await (await get('/admin/audit', admin)).text(), /admin@example.com/);
  } finally {
    globalThis.fetch = originalFetch;
    sql.close();
  }
});

