-- Run once on a new database. No existing records are removed.
CREATE DATABASE IF NOT EXISTS mediguide_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE mediguide_db;
CREATE TABLE departments (
 id BIGINT PRIMARY KEY AUTO_INCREMENT,
 name VARCHAR(100) NOT NULL UNIQUE,
 description VARCHAR(500) NOT NULL,
 floor_number VARCHAR(20) NOT NULL,
 room_number VARCHAR(20) NOT NULL
);
CREATE TABLE doctors (
 id BIGINT PRIMARY KEY AUTO_INCREMENT,
 name VARCHAR(100) NOT NULL,
 specialization VARCHAR(100) NOT NULL,
 department_id BIGINT NOT NULL,
 room_number VARCHAR(20) NOT NULL,
 availability VARCHAR(150) NOT NULL,
 FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE RESTRICT
);
CREATE TABLE navigation_routes (
 id BIGINT PRIMARY KEY AUTO_INCREMENT,
 starting_location VARCHAR(100) NOT NULL,
 destination VARCHAR(100) NOT NULL,
 directions VARCHAR(1500) NOT NULL,
 UNIQUE(starting_location,destination),
 CHECK(starting_location <> destination)
);
CREATE TABLE hospital_information (
 id BIGINT PRIMARY KEY AUTO_INCREMENT,
 title VARCHAR(100) NOT NULL UNIQUE,
 description VARCHAR(1000) NOT NULL
);
CREATE TABLE faqs (
 id BIGINT PRIMARY KEY AUTO_INCREMENT,
 question VARCHAR(250) NOT NULL,
 keywords VARCHAR(500) NOT NULL,
 answer VARCHAR(1000) NOT NULL
);
CREATE TABLE feedback (
 id BIGINT PRIMARY KEY AUTO_INCREMENT,
 visitor_name VARCHAR(80) NOT NULL,
 rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
 message VARCHAR(1000) NOT NULL,
 created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6)
);
CREATE TABLE admins (
 id BIGINT PRIMARY KEY AUTO_INCREMENT,
 username VARCHAR(80) NOT NULL UNIQUE,
 password_hash VARCHAR(255) NOT NULL
);
-- Spring Boot provisions the first administrator using an environment variable.
INSERT INTO departments(name,description,floor_number,room_number) VALUES
('General Medicine', 'General consultations and follow-up visits.', 'Ground', 'G04'),
('Cardiology', 'Heart and cardiovascular outpatient services.', '1', '104'),
('Orthopaedics', 'Bone, joint and mobility consultations.', '1', '108'),
('Paediatrics', 'Child health and growth clinics.', '2', '203'),
('Dermatology', 'Skin, hair and nail consultations.', '2', '207'),
('Ophthalmology', 'Eye examinations and vision services.', '3', '302');
INSERT INTO doctors(name,specialization,department_id,room_number,availability) VALUES
('Dr. Meera Rao', 'Internal medicine', 1, 'G04', 'Tue, Thu, Sat · 9 am – 1 pm'),
('Dr. Aarav Menon', 'Cardiologist', 2, '104', 'Mon, Wed, Fri · 10 am – 2 pm'),
('Dr. Isha Nair', 'Orthopaedic surgeon', 3, '108', 'Tue, Thu, Sat · 9 am – 1 pm'),
('Dr. Rohan Das', 'Paediatrician', 4, '203', 'Mon, Wed, Fri · 10 am – 2 pm'),
('Dr. Ananya Sen', 'Dermatologist', 5, '207', 'Tue, Thu, Sat · 9 am – 1 pm'),
('Dr. Kabir Shah', 'Ophthalmologist', 6, '302', 'Mon, Wed, Fri · 10 am – 2 pm');
INSERT INTO hospital_information(title,description) VALUES
('Visiting hours', 'General wards welcome visitors daily from 4 pm to 7 pm. Collect a visitor pass at reception. Two visitors per patient.'),
('Registration', 'Visit counter G01 near the main entrance from 8 am to 5 pm, Monday to Saturday. Collect a token, complete the form and keep your registration slip.'),
('Billing', 'Pay at counter G02 beside registration, open daily from 8 am to 8 pm. Cash, cards and UPI are accepted.'),
('Pharmacy', 'The ground floor pharmacy at G06 is open 24 hours, beside the east exit.'),
('Laboratory', 'Sample collection is in room 102 on floor 1, Monday to Saturday from 7 am to 3 pm. Bring your request slip.'),
('Emergency help desk', 'The emergency desk is open 24 hours next to the ambulance entrance, ground floor G08. Use internal extension 100.'),
('Required documents', 'Bring a photo ID and any appointment slip. Returning visitors can bring their registration card. Show documents only at the counter.'),
('Help desk', 'Ask at the main reception on the ground floor or dial internal extension 101. Staff are available 24 hours.');
INSERT INTO faqs(question,keywords,answer) VALUES
('When can I visit a patient?', 'visiting hours,visitor pass,visit,visitors,visiting,ward', 'General wards welcome visitors daily from 4 pm to 7 pm. Collect a visitor pass at reception. Two visitors per patient.'),
('How do I register?', 'register,registration,token,appointment', 'Visit counter G01 near the main entrance from 8 am to 5 pm, Monday to Saturday. Collect a token, complete the form and keep your registration slip.'),
('Where can I pay my bill?', 'billing,bill,pay,payment,upi,fees', 'Pay at counter G02 beside registration, open daily from 8 am to 8 pm. Cash, cards and UPI are accepted.'),
('Is the pharmacy open at night?', 'pharmacy,medicines,medicine,drug store', 'The ground floor pharmacy at G06 is open 24 hours, beside the east exit.'),
('Where is the laboratory?', 'lab,laboratory,tests,blood test,sample', 'Sample collection is in room 102 on floor 1, Monday to Saturday from 7 am to 3 pm. Bring your request slip.'),
('Where is the emergency desk?', 'emergency,ambulance,urgent', 'The emergency desk is open 24 hours next to the ambulance entrance, ground floor G08. Use internal extension 100.'),
('Which documents should I bring?', 'documents,document,id proof,photo id,papers', 'Bring a photo ID and any appointment slip. Returning visitors can bring their registration card. Show documents only at the counter.'),
('How do I contact reception?', 'help desk,reception,contact,phone,help', 'Ask at the main reception on the ground floor or dial internal extension 101. Staff are available 24 hours.');
INSERT INTO feedback(visitor_name,rating,message) VALUES
('Anil',5,'The directions to the pharmacy were easy to follow.'),
('Maya',4,'Please add more signs near the lifts.');
-- Combine written instructions once at setup. Only the finished routes remain.
CREATE TEMPORARY TABLE stops (place VARCHAR(100), to_desk TEXT, from_desk TEXT);
INSERT INTO stops VALUES
('Main entrance', 'Walk straight through the glass doors to main reception.', 'Walk through the glass doors opposite reception.'),
('Main reception', '', 'You are at main reception.'),
('Registration', 'Return along the blue line to main reception.', 'Follow the blue line left to counter G01.'),
('Billing', 'Walk past registration to main reception.', 'Turn left and pass registration to counter G02.'),
('Pharmacy', 'Follow signs for main reception along the east corridor.', 'Turn right along the east corridor to G06 by the exit.'),
('Emergency help desk', 'Follow the red line indoors to main reception.', 'Follow the red line to G08 by the ambulance entrance.'),
('General Medicine', 'Follow the green line back to main reception.', 'Follow the green line straight ahead to G04.'),
('Cardiology', 'Return to the central lifts and take a lift to Ground.
Exit towards main reception.', 'Take the central lift beside reception to floor 1.
Turn left and follow the room signs to 104.'),
('Orthopaedics', 'Return to the central lifts and take a lift to Ground.
Exit towards main reception.', 'Take the central lift beside reception to floor 1.
Turn right and follow the room signs to 108.'),
('Paediatrics', 'Return to the central lifts and take a lift to Ground.
Exit towards main reception.', 'Take the central lift beside reception to floor 2.
Turn left and follow the room signs to 203.'),
('Dermatology', 'Return to the central lifts and take a lift to Ground.
Exit towards main reception.', 'Take the central lift beside reception to floor 2.
Turn right and follow the room signs to 207.'),
('Ophthalmology', 'Return to the central lifts and take a lift to Ground.
Exit towards main reception.', 'Take the central lift beside reception to floor 3.
Turn left and follow the room signs to 302.'),
('Laboratory', 'Return to the central lifts and take a lift to Ground.
Exit towards main reception.', 'Take the central lift beside reception to floor 1.
Turn right and follow the room signs to 102.');
CREATE TEMPORARY TABLE ends_list AS SELECT * FROM stops;
INSERT INTO navigation_routes(starting_location,destination,directions)
SELECT s.place,e.place,CONCAT_WS(CHAR(10),NULLIF(s.to_desk,''),e.from_desk)
FROM stops s CROSS JOIN ends_list e WHERE s.place <> e.place;
DROP TEMPORARY TABLE stops,ends_list;
