export type Field = {id:string;label:string;type:string;required?:boolean;full?:boolean;options?:string[];min?:number};
export const applicationFields: Record<string,Field[]> = {
  "maker": [
    {
      "id": "name",
      "label": "Full name",
      "type": "text",
      "required": true,
      "full": false
    },
    {
      "id": "email",
      "label": "Email address",
      "type": "email",
      "required": true
    },
    {
      "id": "organization",
      "label": "Organization / group / school",
      "type": "text",
      "required": false,
      "full": false
    },
    {
      "id": "phone",
      "label": "Phone number",
      "type": "tel"
    },
    {
      "id": "role",
      "label": "Role / title",
      "type": "text",
      "required": false,
      "full": false
    },
    {
      "id": "website",
      "label": "Website / portfolio / social link",
      "type": "url"
    },
    {
      "id": "alternate",
      "label": "Alternate event-day contact",
      "type": "text",
      "required": false,
      "full": false
    },
    {
      "id": "alternateEmail",
      "label": "Alternate contact email",
      "type": "email"
    },
    {
      "id": "alternatePhone",
      "label": "Alternate contact mobile",
      "type": "tel"
    },
    {
      "id": "contactMethod",
      "label": "Preferred contact method",
      "type": "select",
      "options": [
        "Email",
        "Phone",
        "Either"
      ],
      "required": false
    },
    {
      "id": "title",
      "label": "Presentation / exhibit / workshop title",
      "type": "text",
      "required": true,
      "full": true
    },
    {
      "id": "format",
      "label": "Format",
      "type": "checks",
      "options": [
        "Hands-on workshop",
        "Live demonstration",
        "Talk / presentation",
        "Interactive exhibit / activity",
        "Performance / showcase",
        "Vendor / merchandise booth",
        "Panel / discussion",
        "Other"
      ],
      "required": true,
      "full": true
    },
    {
      "id": "concept",
      "label": "Concept and planned activity",
      "type": "textarea",
      "required": true,
      "full": true
    },
    {
      "id": "publicDescription",
      "label": "Short public program description (2–3 sentences)",
      "type": "textarea",
      "required": true,
      "full": true
    },
    {
      "id": "experience",
      "label": "What will participants do, make, learn or take home?",
      "type": "textarea",
      "required": true,
      "full": true
    },
    {
      "id": "audience",
      "label": "Target audience",
      "type": "checks",
      "options": [
        "Children",
        "Teens",
        "Adults",
        "Families / all ages",
        "Beginners",
        "Experienced makers"
      ],
      "required": false,
      "full": true
    },
    {
      "id": "minimumAge",
      "label": "Minimum age / supervision",
      "type": "text",
      "required": false,
      "full": false
    },
    {
      "id": "capacity",
      "label": "Maximum participants per session",
      "type": "number",
      "required": false,
      "min": 0
    },
    {
      "id": "duration",
      "label": "Duration (minutes or ongoing)",
      "type": "text",
      "required": true,
      "full": false
    },
    {
      "id": "sessions",
      "label": "Number of sessions / frequency",
      "type": "text",
      "required": false,
      "full": false
    },
    {
      "id": "schedule",
      "label": "Availability, setup and teardown time",
      "type": "textarea",
      "required": false,
      "full": true
    },
    {
      "id": "staff",
      "label": "Total people needed to run activity",
      "type": "number",
      "required": true,
      "min": 1
    },
    {
      "id": "bringing",
      "label": "People you are bringing",
      "type": "number",
      "required": true,
      "min": 0
    },
    {
      "id": "volunteers",
      "label": "Additional Maker Fest volunteers requested",
      "type": "number",
      "required": false,
      "min": 0
    },
    {
      "id": "volunteerSkills",
      "label": "Volunteer roles / skills needed",
      "type": "text",
      "required": false,
      "full": false
    },
    {
      "id": "materials",
      "label": "Materials or tools provided / items participants should bring",
      "type": "textarea",
      "required": false,
      "full": true
    },
    {
      "id": "accessibility",
      "label": "Accessibility needs or alternative ways to participate",
      "type": "textarea",
      "required": false,
      "full": true
    },
    {
      "id": "setup",
      "label": "Preferred setup",
      "type": "checks",
      "options": [
        "Indoor booth / exhibit",
        "Outdoor area",
        "Classroom / workshop room",
        "Stage / presentation space",
        "Open floor space",
        "Flexible / no preference"
      ],
      "required": false,
      "full": true
    },
    {
      "id": "tables",
      "label": "Number of tables",
      "type": "number",
      "required": false,
      "min": 0
    },
    {
      "id": "chairs",
      "label": "Number of chairs",
      "type": "number",
      "required": false,
      "min": 0
    },
    {
      "id": "space",
      "label": "Required floor space (width × depth)",
      "type": "text",
      "required": false,
      "full": false
    },
    {
      "id": "water",
      "label": "Water / sink or drainage needs",
      "type": "text",
      "required": false,
      "full": false
    },
    {
      "id": "tableSize",
      "label": "Table size or configuration",
      "type": "text",
      "required": false,
      "full": false
    },
    {
      "id": "resources",
      "label": "Requested resources",
      "type": "checks",
      "options": [
        "Wi-Fi / internet",
        "Electrical outlets",
        "Projector / screen",
        "Microphone / PA",
        "Laptop / display monitor",
        "Technical / AV assistance",
        "Ethernet connection",
        "Other"
      ],
      "required": false,
      "full": true
    },
    {
      "id": "technical",
      "label": "Electrical, internet and AV details",
      "type": "textarea",
      "required": false,
      "full": true
    },
    {
      "id": "hazards",
      "label": "Does your activity involve any of the following?",
      "type": "checks",
      "options": [
        "Heat, flame or soldering",
        "Power tools / moving machinery",
        "Chemicals, fumes or dust",
        "Food / drinks / live animals",
        "High noise / flashing lights",
        "None / not applicable"
      ],
      "required": false,
      "full": true
    },
    {
      "id": "safety",
      "label": "Safety precautions, supervision, ventilation, loading or special requirements",
      "type": "textarea",
      "required": false,
      "full": true
    },
    {
      "id": "sales",
      "label": "Will you sell merchandise, collect payments or donations?",
      "type": "select",
      "options": [
        "Yes",
        "No",
        "Undecided"
      ],
      "required": true
    },
    {
      "id": "salesDetails",
      "label": "Items, price range and payment method (if applicable)",
      "type": "textarea",
      "required": false,
      "full": true
    },
    {
      "id": "fees",
      "label": "Will participants pay a workshop / materials fee?",
      "type": "select",
      "options": [
        "Yes",
        "No",
        "Undecided"
      ],
      "required": true
    },
    {
      "id": "feeDetails",
      "label": "Proposed fee, purpose and payment arrangements",
      "type": "textarea",
      "required": false,
      "full": true
    },
    {
      "id": "support",
      "label": "Requested organizer support, reimbursement or sponsorship",
      "type": "textarea",
      "required": false,
      "full": true
    },
    {
      "id": "bio",
      "label": "Presenter / organization bio and relevant experience",
      "type": "textarea",
      "required": false,
      "full": true
    },
    {
      "id": "links",
      "label": "Links to photos, logos, videos or examples",
      "type": "textarea",
      "required": false,
      "full": true
    },
    {
      "id": "comments",
      "label": "Additional questions or requests",
      "type": "textarea",
      "required": false,
      "full": true
    }
  ],
  "volunteer": [
    {
      "id": "name",
      "label": "Full name",
      "type": "text",
      "required": true,
      "full": false
    },
    {
      "id": "email",
      "label": "Email address",
      "type": "email",
      "required": true
    },
    {
      "id": "phone",
      "label": "Phone number",
      "type": "tel"
    },
    {
      "id": "organization",
      "label": "School, organization or affiliation",
      "type": "text",
      "required": false,
      "full": false
    },
    {
      "id": "ageGroup",
      "label": "Age group",
      "type": "select",
      "options": [
        "Under 18",
        "18 or older",
        "Prefer to discuss"
      ],
      "required": true
    },
    {
      "id": "contactMethod",
      "label": "Preferred contact method",
      "type": "select",
      "options": [
        "Email",
        "Phone",
        "Either"
      ],
      "required": false
    },
    {
      "id": "experience",
      "label": "Relevant skills, interests or volunteering experience",
      "type": "textarea",
      "required": false,
      "full": true
    },
    {
      "id": "makerInterest",
      "label": "Are you also interested in exhibiting or presenting?",
      "type": "select",
      "options": [
        "Yes",
        "No",
        "Undecided"
      ],
      "required": false
    },
    {
      "id": "volunteerRoles",
      "label": "Preferred volunteer roles",
      "type": "checks",
      "options": [
        "Setup and teardown",
        "Welcome desk and check-in",
        "Visitor information / wayfinding",
        "Maker and exhibitor assistance",
        "Workshop and activity support",
        "Maker Quest / digital engagement",
        "Photography / media support",
        "Accessibility and guest assistance",
        "General event support",
        "Flexible / wherever needed"
      ],
      "required": true,
      "full": true
    },
    {
      "id": "skills",
      "label": "Special skills, languages or interests",
      "type": "textarea",
      "required": false,
      "full": true
    },
    {
      "id": "teamPreference",
      "label": "Would you prefer to volunteer individually or with a group?",
      "type": "select",
      "options": [
        "Individually",
        "With a group",
        "Either"
      ],
      "required": false
    },
    {
      "id": "teamSize",
      "label": "Approximate group size (if applicable)",
      "type": "number",
      "required": false,
      "min": 1
    },
    {
      "id": "availability",
      "label": "Available periods",
      "type": "checks",
      "options": [
        "Before the festival / planning support",
        "Event setup",
        "Event-day morning",
        "Event-day afternoon",
        "Event teardown",
        "Flexible / to be discussed"
      ],
      "required": true,
      "full": true
    },
    {
      "id": "shiftLength",
      "label": "Preferred time commitment",
      "type": "select",
      "options": [
        "1–2 hours",
        "3–4 hours",
        "Full day",
        "Multiple shifts",
        "Flexible / to be discussed"
      ],
      "required": false
    },
    {
      "id": "accessibility",
      "label": "Optional accommodations or support needed",
      "type": "textarea",
      "required": false,
      "full": true
    },
    {
      "id": "comments",
      "label": "Questions or additional information",
      "type": "textarea",
      "required": false,
      "full": true
    }
  ],
  "sponsor": [
    {
      "id": "organization",
      "label": "Organization name (if applicable)",
      "type": "text",
      "required": false,
      "full": true
    },
    {
      "id": "name",
      "label": "Contact name",
      "type": "text",
      "required": true,
      "full": false
    },
    {
      "id": "role",
      "label": "Role / title",
      "type": "text",
      "required": false,
      "full": false
    },
    {
      "id": "email",
      "label": "Email address",
      "type": "email",
      "required": true
    },
    {
      "id": "phone",
      "label": "Phone number",
      "type": "tel"
    },
    {
      "id": "website",
      "label": "Organization website",
      "type": "url"
    },
    {
      "id": "orgType",
      "label": "Organization type",
      "type": "select",
      "options": [
        "Business",
        "Educational institution",
        "Nonprofit / foundation",
        "Community organization",
        "Government / public agency",
        "Individual",
        "Other"
      ],
      "required": true
    },
    {
      "id": "mission",
      "label": "Briefly describe your organization and its interests",
      "type": "textarea",
      "required": false,
      "full": true
    },
    {
      "id": "contribution",
      "label": "Potential contributions",
      "type": "checks",
      "options": [
        "Financial sponsorship",
        "One-time monetary donation",
        "Equipment / materials donation",
        "In-kind services",
        "Employee volunteer team",
        "Educational partnership",
        "Workshop or activity support",
        "Prizes / Maker Quest rewards",
        "Outreach / promotion",
        "Other / undecided"
      ],
      "required": true,
      "full": true
    },
    {
      "id": "budget",
      "label": "Potential financial support (optional)",
      "type": "select",
      "options": [
        "Under $500",
        "$500–$999",
        "$1,000–$2,499",
        "$2,500–$4,999",
        "$5,000+",
        "To be discussed",
        "Not applicable"
      ],
      "required": false
    },
    {
      "id": "inKind",
      "label": "In-kind contribution, quantity or estimated value",
      "type": "textarea",
      "required": false,
      "full": true
    },
    {
      "id": "interests",
      "label": "Areas of interest",
      "type": "checks",
      "options": [
        "Youth STEM / STEAM",
        "Hands-on workshops",
        "Robotics / emerging technology",
        "Arts and creative making",
        "Workforce development",
        "Accessibility",
        "Community engagement",
        "General festival support"
      ],
      "required": false,
      "full": true
    },
    {
      "id": "goals",
      "label": "What would you hope to support through your donation or partnership?",
      "type": "textarea",
      "required": false,
      "full": true
    },
    {
      "id": "recognition",
      "label": "Potential recognition or engagement",
      "type": "checks",
      "options": [
        "Logo / website recognition",
        "Exhibit space",
        "Sponsor-supported workshop",
        "Digital engagement / Maker Quest",
        "Employee volunteering",
        "Community impact reporting",
        "No recognition requested",
        "Discuss options"
      ],
      "required": false,
      "full": true
    },
    {
      "id": "requirements",
      "label": "Branding, logistical or other requirements",
      "type": "textarea",
      "required": false,
      "full": true
    },
    {
      "id": "timing",
      "label": "Preferred follow-up",
      "type": "select",
      "options": [
        "Within 1 week",
        "Within 2–4 weeks",
        "Flexible"
      ],
      "required": false
    },
    {
      "id": "comments",
      "label": "Additional comments or questions",
      "type": "textarea",
      "required": false,
      "full": true
    }
  ],
  "leadership": [
    {
      "id": "name",
      "label": "Full name",
      "type": "text",
      "required": true,
      "full": false
    },
    {
      "id": "email",
      "label": "Email address",
      "type": "email",
      "required": true
    },
    {
      "id": "organization",
      "label": "Organization / affiliation",
      "type": "text",
      "required": false,
      "full": false
    },
    {
      "id": "phone",
      "label": "Phone number",
      "type": "tel"
    },
    {
      "id": "role",
      "label": "Current role / area of expertise",
      "type": "text",
      "required": false,
      "full": false
    },
    {
      "id": "website",
      "label": "Website / professional profile",
      "type": "url"
    },
    {
      "id": "experience",
      "label": "Relevant experience, skills and community involvement",
      "type": "textarea",
      "required": true,
      "full": true
    },
    {
      "id": "committees",
      "label": "Committee areas of interest",
      "type": "checks",
      "options": [
        "Programming & education",
        "Maker & exhibitor recruitment",
        "Sponsorship & fundraising",
        "Marketing & communications",
        "Volunteer coordination",
        "Venue, logistics & safety",
        "Community & educational outreach",
        "Digital experience & technology",
        "Accessibility & inclusion",
        "Other / flexible"
      ],
      "required": true,
      "full": true
    },
    {
      "id": "position",
      "label": "Preferred role",
      "type": "select",
      "options": [
        "Committee chair",
        "Co-chair",
        "Committee member",
        "Advisor / specialist",
        "Flexible / open to discussion"
      ],
      "required": true
    },
    {
      "id": "goals",
      "label": "What would you like to help achieve?",
      "type": "textarea",
      "required": true,
      "full": true
    },
    {
      "id": "resources",
      "label": "Connections, skills or resources you could bring",
      "type": "textarea",
      "required": false,
      "full": true
    },
    {
      "id": "availability",
      "label": "Estimated availability",
      "type": "select",
      "options": [
        "1–2 hours a week",
        "3–5 hours a week",
        "6+ hours a week",
        "Project-based / occasional",
        "To be discussed"
      ],
      "required": true
    },
    {
      "id": "meetings",
      "label": "Typical meeting availability",
      "type": "checks",
      "options": [
        "Weekday mornings",
        "Weekday afternoons",
        "Weekday evenings",
        "Weekends",
        "Flexible"
      ],
      "required": false,
      "full": true
    },
    {
      "id": "limitations",
      "label": "Scheduling constraints or support needed",
      "type": "textarea",
      "required": false,
      "full": true
    },
    {
      "id": "comments",
      "label": "Questions, ideas or additional information",
      "type": "textarea",
      "required": false,
      "full": true
    }
  ]
};
