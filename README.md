SKYMAT E-COMMERCE
---------------------------------
Overview
---------------------------------
SKYMAT E-COMMERCE is a custom e-commerce application developed by Facts Computer Software House LLC. for SKYMAT BUILDING MATERIALS TRADING LLC.

Features
--------------------------------
JWT Authentication: Secure user authentication using JSON Web Tokens.

API Service: The API service communicating with the MSSQL database (FEAPI) is developed in .NET, ensuring robust backend support.

Payment Gateway Integration: U-Tap payment gateway is integrated and handled through server-side API route handlers.

Technologies Used
-------------------------------
Next.js 14: A React framework for building server-rendered applications.
React 18: The latest version of React for building user interfaces.
Styled Components: A library for writing CSS in JS.
Tailwind CSS: A utility-first CSS framework for rapid UI development.
Chakra UI: A simple, modular, and accessible component library for React.

Getting Started
-------------------------------
Prerequisites
Make sure you have Node.js installed on your machine.

Installation
-------------------------------
Clone the repository:
git clone <repository-url>
cd <repository-directory>
2.Install the dependencies

npm install
Runnig the application in development server
npm run dev

The application will be available at http://localhost:3000.

Routes folder structure
--------------------------------
src
└── app
    └── pagename1
        └── page.jsx
    └── pagename2
        └── page.jsx
Payment gateway Integration
--------------------------------
The U-Tap payment gateway is handled via API route handlers from the server side, ensuring secure transactions for users.