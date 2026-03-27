
# Project README

This document provides a comprehensive overview of the project, including its structure, development and deployment procedures, environment variable configuration, and database management.

## Project Structure

The project follows a standard structure for a modern web application, with a clear separation of concerns between different parts of the codebase.

```
.
├── .idx/
│   ├── airules.md
│   └── dev.nix
├── .vscode/
│   └── settings.json
├── dist/
│   ├── assets/
│   │   ├── index-BWx89jOK.js
│   │   └── index-CZGNuXjx.css
│   ├── index.html
│   └── vite.svg
├── public/
│   └── vite.svg
├── seed_data/
│   ├── contact_submissions.json
│   ├── locations.json
│   ├── pages.json
│   ├── products.json
│   ├── quote_requests.json
│   └── services.json
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── components/
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── Layout.tsx
│   │   └── Spinner.tsx
│   ├── hooks/
│   │   ├── useFirestore.ts
│   │   └── useForm.ts
│   ├── pages/
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── HomePage.tsx
│   │   ├── Locations.tsx
│   │   ├── NotFound.tsx
│   │   ├── Products.tsx
│   │   ├── Quality.tsx
│   │   ├── Quote.tsx
│   │   └── Services.tsx
│   ├── types/
│   │   └── index.ts
│   ├── App.css
│   ├── App.tsx
│   ├── firebase.ts
│   ├── index.css
│   └── main.tsx
├── README.md
├── eslint.config.js
├── export.mjs
├── firebase.json
├── firestore.rules
├── import.mjs
├── index.html
├── package-lock.json
├── package.json
├── package.json.backup
├── postcss.config.js
├── seed.mjs
├── seed_locations_lae.json
├── seed_locations_portmoresby.json
├── seed_pages_about.json
├── seed_pages_contact.json
├── seed_pages_home.json
├── seed_pages_projects.json
├── seed_pages_quality.json
├── seed_pages_services.json
├── seed_products_standard.json
├── seed_products_structural.json
├── seed_services_equipment.json
├── seed_services_supply.json
├── serviceAccountKey.json
├── storage.rules
├── tailwind.config.js
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## Development

To run the development server, use the following command:

```bash
npm run dev
```

## Deployment

To deploy the application to Firebase Hosting, run:

```bash
npm run build
firebase deploy --only hosting
```

## Environment Variables

This project requires a `.env` file in the root directory with the following environment variables:

```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

## Database Management

### Backup

To back up the Firestore database, run the following command:

```bash
node export.mjs
```

This will create a `firestore-backup.json` file in the root directory.

### Restore

To restore the Firestore database from a backup, run:

```bash
node import.mjs
```

This will populate the database with the data from `firestore-backup.json`.
