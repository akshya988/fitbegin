# FITBEGIN – Fitness Website

FITBEGIN is a responsive fitness website homepage developed using Next.js, React, TypeScript and Tailwind CSS.

The project recreates a fitness website interface with multiple sections, responsive layouts and frontend interactions.

## Live Demo

https://fitbeginproject.vercel.app/

## GitHub Repository

https://github.com/akshya988/fitbegin

## Features

- Responsive homepage
- Hero section
- Fitness facilities section
- About section
- Fitness services
- Trainer profiles
- Testimonials
- Blog section
- Newsletter interface
- Mobile navigation menu
- Section-based navigation
- Client-side form validation
- Interactive buttons and links

## Technology Stack

- Next.js
- React.js
- TypeScript
- Tailwind CSS
- CSS
- Git and GitHub
- Vercel

## Dependencies

The main project dependencies include:

- Next.js
- React
- React DOM
- TypeScript
- Tailwind CSS

Development dependencies are managed through the project's package.json file.

## Installation Instructions

Clone the repository:

```bash
git clone https://github.com/akshya988/fitbegin.git
```

Navigate to the project directory:

```bash
cd fitbegin
```

Install dependencies:

```bash
npm install
```

## Development Command

Start the local development server:

```bash
npm run dev
```

Open the following address in your browser:

http://localhost:3000

## Production Build Command

Create an optimized production build:

```bash
npm run build
```

Start the production server locally:

```bash
npm start
```

## Deployment Instructions

The project is deployed using Vercel.

1. Push the project source code to GitHub.
2. Import the GitHub repository into Vercel.
3. Select Next.js as the framework.
4. Configure environment variables if required.
5. Deploy the project.
6. Access the generated production URL.

Vercel automatically redeploys the website when new changes are pushed to the connected GitHub repository.

## Environment Configuration

The current frontend implementation does not require any custom environment variables.

External images are loaded directly from Unsplash URLs.

No API keys, database credentials or private environment configuration are required by the current implementation.

## API Documentation

This project does not currently use a backend or external data API.

The website uses static content and client-side React state.

The newsletter form demonstrates frontend email validation and a confirmation message without sending data to a server.

## Project Structure

```text
fitbegin/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── public/
├── package.json
├── next.config.ts
├── tsconfig.json
└── README.md
```

## Assumptions

- The project scope is limited to recreating the reference homepage.
- Static sample content is sufficient for demonstrating the frontend interface.
- Newsletter functionality is represented as a frontend-only interaction.
- Fitness images are loaded from external Unsplash URLs.
- Backend services are outside the scope of the current implementation.

## Known Limitations

- Newsletter subscriptions are not stored in a database.
- No backend or server-side API is connected.
- External image availability depends on the image provider.
- Blog and trainer information are static sample content.
- Booking links navigate to the contact section rather than an online booking system.

## Deployment Links

Live Website:
https://fitbeginproject.vercel.app/

GitHub:
https://github.com/akshya988/fitbegin