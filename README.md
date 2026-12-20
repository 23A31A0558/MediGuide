
# 🏥 MediGuide – Patient/Visitor Navigation Assistant

## 📌 Overview

MediGuide is a full-stack web application that helps patients and visitors easily locate hospital departments, doctors and facilities while accessing essential hospital information.

## 🎯 Problem Statement

Patients and visitors struggle to locate hospital departments, doctors and facilities. MediGuide simplifies hospital navigation and access to essential information through a web-based platform.

## 💡 Proposed Solution

A centralized hospital assistance platform that provides department information, doctor details, navigation directions and answers to frequently asked questions.

## ✨ Key Features

### Patient / Visitor Module
- Search hospital departments
- View doctor details and availability
- Access step-by-step navigation directions
- Check hospital facilities and visiting hours
- FAQ assistant
- Submit feedback

### Admin Module
- Secure admin login
- Manage departments and doctors
- Manage navigation routes
- Update hospital information and FAQs
- View visitor feedback

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| Frontend | HTML, CSS, React JS |
| Backend | Java, Spring Boot |
| Database | MySQL |
| Communication | REST APIs |

## 🏗️ System Architecture

React JS Frontend
        ↕
     REST APIs
        ↕
Spring Boot Backend
        ↕
   MySQL Database

## ⚙️ Installation and Setup

### Prerequisites
- Java JDK
- Maven
- Node.js and npm
- MySQL

### Backend Setup

1. Create a MySQL database.
2. Configure database credentials in `application.properties`.
3. Navigate to the backend folder.
4. Run:

   ```bash
   mvn spring-boot:run
   ```

### Frontend Setup

1. Navigate to the frontend folder.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the React application using the command specified in `package.json`.

## ✅ Benefits

- Reduces repetitive enquiries to hospital staff
- Saves patients' and visitors' time
- Simplifies hospital navigation
- Improves accessibility to hospital information
- Enhances the overall visitor experience

## 🚀 Future Enhancements

- Interactive hospital floor maps
- Multilingual support
- QR code-based navigation
- Online appointment booking

## 👨‍💻 Author

**Tolety Sai Charan**  
B.Tech – Computer Science and Engineering  
Pragati Engineering College
