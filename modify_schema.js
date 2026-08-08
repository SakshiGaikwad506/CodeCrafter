const fs = require('fs');
let code = fs.readFileSync('src/db/schema.ts', 'utf-8');

code = code.replace("progress: integer('progress').notNull(),", `progress: integer('progress').notNull(),
  type: text('type'),
  description: text('description'),
  priority: text('priority'),
  incidentDate: text('incident_date'),
  incidentTime: text('incident_time'),
  city: text('city'),
  state: text('state'),
  locationDetails: text('location_details'),
  lat: text('lat'),
  lng: text('lng'),
  victims: text('victims'),
  witnesses: text('witnesses'),
  investigator: text('investigator'),
  notes: text('notes'),`);

// Update evidence to have caseId and fileUrl
code = code.replace("evidenceId: text('evidence_id').notNull(),", `evidenceId: text('evidence_id').notNull(),
  caseId: text('case_id'),
  fileUrl: text('file_url'),
  fileName: text('file_name'),`);

// Update suspects to have caseId
code = code.replace("name: text('name').notNull(),", `name: text('name').notNull(),
  caseId: text('case_id'),`);

fs.writeFileSync('src/db/schema.ts', code);
