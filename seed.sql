INSERT INTO cases (case_id, title, status, progress) VALUES
('CAS-992', 'Downtown Smuggling Ring', 'Active', 65),
('CAS-984', 'Industrial Sabotage', 'Review', 90),
('CAS-971', 'Port Area Incident', 'Closed', 100);

INSERT INTO suspects (name, status, risk, last_seen) VALUES
('John Doe', 'Under Investigation', 'High', 'Downtown Sector'),
('Jane Smith', 'Cleared', 'Low', 'North District'),
('Alex Johnson', 'Persons of Interest', 'Medium', 'Industrial Park'),
('Sarah Williams', 'Under Investigation', 'High', 'Port Area'),
('Marcus Vance', 'Persons of Interest', 'Medium', 'South End');

INSERT INTO evidence (evidence_id, type, "desc") VALUES
('EV-102', 'Document', 'Financial Records - Offshore'),
('EV-103', 'Media', 'CCTV Footage - Port Area'),
('EV-104', 'Physical', 'Recovered Communications Device'),
('EV-105', 'Digital', 'Encrypted Hard Drive Image'),
('EV-106', 'Biological', 'DNA Sample from Crime Scene');

INSERT INTO locations (lat, lng, "desc", risk, time_offset) VALUES
('40.7128', '-74.0060', 'Downtown Sector Incident', 'high', 10),
('40.7580', '-73.9855', 'North District Cluster', 'medium', 40),
('40.7000', '-74.0150', 'Port Area Activity', 'low', 80),
('40.7300', '-73.9950', 'Industrial Park Incident', 'high', 90);
