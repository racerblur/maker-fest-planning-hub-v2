CREATE TABLE IF NOT EXISTS recruitment_applications (
 id TEXT PRIMARY KEY,
 type TEXT NOT NULL CHECK(type IN ('maker','volunteer','sponsor','leadership')),
 data TEXT NOT NULL,
 status TEXT NOT NULL DEFAULT 'New' CHECK(status IN ('New','In review','Needs follow-up','Approved in principle','Declined')),
 owner TEXT NOT NULL DEFAULT '',
 notes TEXT NOT NULL DEFAULT '',
 revision INTEGER NOT NULL DEFAULT 1,
 updated_by TEXT,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS recruitment_type_status ON recruitment_applications(type,status,created_at);

CREATE TRIGGER IF NOT EXISTS recruitment_review_audit AFTER UPDATE ON recruitment_applications
WHEN OLD.revision <> NEW.revision
BEGIN
 INSERT INTO audit_log(actor,action,record_type,record_id)
 VALUES(NEW.updated_by,'review','recruitment',NEW.id);
END;
