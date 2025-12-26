ACC – Accessible Classroom Companion

One online class. Many abilities.

ACC (Accessible Classroom Companion) is a web application that demonstrates how a single online class can be accessed in parallel by blind, deaf, and mute students — without increasing teacher workload.

This project focuses on accessibility-first design, not AI gimmicks or heavy integrations.

🎯 Problem Statement

Online classrooms often assume:

Everyone can see slides

Everyone can hear explanations

Everyone can speak or type quickly

This excludes:

👁️ Blind students (screen dependency)

👂 Deaf students (audio dependency)

🗣️ Mute students (verbal interaction dependency)

Teachers are also overloaded and cannot manage separate tools for each disability.

💡 Our Solution

ACC introduces a parallel accessibility layer over a single online class:

Teacher uploads lesson once

Content is automatically structured

Students access the same lesson in different accessible formats

Doubts can be submitted without speaking or hearing

All of this works alongside any online meeting platform.

🧩 Key Features
👨‍🏫 Teacher

Create class

Upload lesson content (text)

Content is automatically structured into sections

No extra work per disability

👁️ Blind Student

Screen-reader friendly interface

Keyboard-only navigation

Structured lesson sections

Voice-based doubt submission

👂 Deaf Student

Clean, structured text content

Clear section-wise reading

Text-based doubt interaction

🗣️ Mute Student

Read lesson content

Submit doubts via:

Text

Audio upload (no speaking required)

🛠️ Tech Stack
Frontend

HTML

CSS

Vanilla JavaScript

Accessibility-first semantic HTML

Backend

Node.js

Express.js

MongoDB

Multer (audio uploads)

Accessibility

Screen reader compatible (NVDA / Narrator)

Keyboard navigation

High-contrast, minimal UI

No animations or visual dependency

⚙️ How It Works (Flow)

Teacher signs up and creates a class

Teacher uploads lesson content

Backend structures content into sections

Student signs up with accessibility preference:

Blind / Deaf / Mute

Student is redirected to the appropriate accessible interface

Student reads lesson and submits doubts

Teacher can view doubts after class

🚀 How to Run Locally
Backend
cd backend
npm install
node server.js

Frontend

Open frontend/index.html using Live Server

Make sure backend runs on http://localhost:5000

🎥 Demo Highlights

Accessibility-specific student views

Screen reader reading lesson content

Keyboard navigation for blind students

Audio doubt submission

Same lesson, multiple accessibility paths