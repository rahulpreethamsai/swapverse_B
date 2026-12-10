# SwapVerse

**Live Demo:** https://swapverse00.netlify.app/  
**Repository:** https://github.com/rahulpreethamsai/swapverse_B

## About This Project

SwapVerse is a marketplace-style web application that allows users to list items, discover items posted by others, and propose swaps or deposit-based exchanges.

I developed the frontend using React, TypeScript, Vite and Tailwind CSS. The application includes authentication screens, item listings, search and filtering, item management, swap proposals, transaction dashboards, user profiles, reviews and dispute-related interfaces.

The application communicates with a backend through Axios-based API services and uses React Context for authentication state.

One of the main engineering challenges was coordinating multiple states and user interactions across item listings and swap lifecycles.

Future improvements include stronger mobile layouts, more consistent error and empty states, improved session handling, and further component-level refactoring.

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Axios
- Formik and Yup
- Framer Motion

## Features

- User registration and login
- Browse and search item listings
- Category and status filtering
- Sorting and pagination
- Create, edit and delete item listings
- Image upload and preview
- Propose swaps and deposit-based exchanges
- Manage swap transactions
- Reviews and dispute-related workflows
- User profiles

## Run Locally

Requirements: Node.js and npm.

```bash
git clone https://github.com/rahulpreethamsai/swapverse_B.git
cd swapverse_B
npm install
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Backend

The frontend currently communicates with the deployed backend through the API service configuration in `src/services/api.ts`.

The backend must be available for authentication, item management and swap-related API operations.


Document any incomplete features, known bugs, or backend dependencies here. Do not describe unfinished functionality as production-ready.
