# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


Of course. Here is a professional and clean README file for your project. You can copy and paste this directly into your README.md file on GitHub.

React Contact List
A clean, modern, and responsive single-page application for managing contacts, built with React, Vite, and Tailwind CSS. This project demonstrates core React concepts, including state management with hooks, component-based architecture, and asynchronous operations.

Live Demo: https://tria-frontend-assignment-lime.vercel.app/

Features
View Contacts: Displays a list of all contacts in a clean, user-friendly interface.

Live Search: Instantly filter contacts by name using the real-time search bar.

Add New Contacts: A simple and intuitive form to add new contacts to the list.

Loading & Empty States: Provides clear user feedback during data fetching and when no contacts are found.

Responsive Design: A fully responsive layout that works seamlessly on desktop, tablet, and mobile devices.

User Notifications: Uses react-hot-toast to show a confirmation message when a contact is successfully added.


Tech Stack
Framework: React

Build Tool: Vite

Styling: Tailwind CSS

Icons: Lucide React

Notifications: React Hot Toast


Getting Started
Follow these instructions to set up and run the project locally on your machine.

Prerequisites
You need to have Node.js (version 18 or higher) and npm installed on your computer.

Installation
Clone the repository:

Bash

git clone https://github.com/your-username/your-repo-name.git
Navigate to the project directory:

Bash

cd your-repo-name
Install the dependencies:

Bash

npm install
Start the development server:

Bash

npm run dev
The application will now be running and accessible at http://localhost:5173.


Assumptions & Design Choices
API Mocking: To simulate real-world asynchronous behavior, the contact data is hardcoded and fetched with a setTimeout delay within a useEffect hook.

State Management: All application state is managed locally within React components using the useState and useEffect hooks. This approach is efficient and sufficient for an application of this scale, avoiding the need for external state management libraries.

Unique IDs: New contacts are assigned a unique ID using Date.now(). In a production environment, this would typically be handled by a backend database.

