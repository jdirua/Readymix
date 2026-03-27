
/*
This script seeds the Firestore database with sample data for a client user
and their associated quote requests.

**Instructions:**

1.  **Set up Firebase Admin SDK:**
    *   Go to your Firebase Project Settings -> Service Accounts.
    *   Click "Generate new private key" and download the JSON file.
    *   **IMPORTANT:** Rename this file to `serviceAccountKey.json` and place it in the `scripts` directory.
    *   **Add `serviceAccountKey.json` to your `.gitignore` file to keep your credentials secure.**

2.  **Install Dependencies:**
    *   Run `npm install -D firebase-admin`

3.  **Create a Test User in Firebase:**
    *   Go to the Firebase Console -> Authentication -> Users.
    *   Click "Add user".
    *   Use the email `client@test.com` and any password.
    *   After the user is created, copy their **User UID**.

4.  **Update the `sampleUserId`:**
    *   In this script, replace the placeholder `YOUR_TEST_USER_UID` with the UID you copied.

5.  **Run the Script:**
    *   You'll need `ts-node` to run this TypeScript file. If you don't have it, run `npm install -g ts-node`.
    *   From your project root, run: `ts-node scripts/seed.ts`
*/

import * as admin from 'firebase-admin';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

// --- Configuration ---
// ** IMPORTANT: Replace this with the UID of your test user from the Firebase Console **
const sampleUserId = '0I7VamUWd5ZnNIVcSAaW3dC34pB3'; 
// ---

const seedDatabase = async () => {
  try {
    console.log('Starting to seed database...');

    // 1. Create a sample user document
    const userRef = db.collection('users').doc(sampleUserId);
    await userRef.set({
      email: 'client@test.com',
      displayName: 'John Doe',
      companyName: 'Acme Construction Inc.',
      phoneNumber: '555-123-4567',
      isAdmin: false,
    });
    console.log(`✅ Seeded user: ${sampleUserId}`);


    // 2. Create a sample quote request for this user
    const quoteRef = db.collection('quote_requests').doc();
    await quoteRef.set({
      userId: sampleUserId, // Link to the user
      name: 'John Doe',
      email: 'client@test.com',
      phone: '555-123-4567',
      projectDescription: 'Foundation for a new two-story residential building. Approximately 50 cubic meters required.',
      concreteGrade: '25MPa',
      quantity: '50',
      deliveryDate: admin.firestore.Timestamp.fromDate(new Date('2024-08-15')),
      deliveryAddress: '123 Main Street, Port Moresby',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      // New status fields
      status: 'Submitted',
      statusHistory: [
        {
          status: 'Submitted',
          timestamp: admin.firestore.FieldValue.serverTimestamp(),
          notes: 'Initial request received from client.',
        },
      ],
    });
    console.log(`✅ Seeded quote request: ${quoteRef.id}`);

    // 3. Create a second, more advanced quote request
    const quoteRef2 = db.collection('quote_requests').doc();
    await quoteRef2.set({
        userId: sampleUserId,
        name: 'John Doe',
        email: 'client@test.com',
        phone: '555-123-4567',
        projectDescription: 'Large commercial warehouse flooring.',
        concreteGrade: '32MPa',
        quantity: '200',
        deliveryDate: admin.firestore.Timestamp.fromDate(new Date('2024-09-01')),
        deliveryAddress: 'Lot 45, Gerehu Industrial Park',
        createdAt: admin.firestore.Timestamp.fromDate(new Date('2024-07-10')),
        status: 'Approved',
        statusHistory: [
            {
                status: 'Submitted',
                timestamp: admin.firestore.Timestamp.fromDate(new Date('2024-07-10')),
                notes: 'Initial request received from client.',
            },
            {
                status: 'Reviewed',
                timestamp: admin.firestore.Timestamp.fromDate(new Date('2024-07-11')),
                notes: 'Reviewed by sales team. Quote prepared.',
            },
            {
                status: 'Approved',
                timestamp: admin.firestore.Timestamp.fromDate(new Date('2024-07-12')),
                notes: 'Client approved the quote. Awaiting payment.',
            }
        ]
    });
    console.log(`✅ Seeded quote request 2: ${quoteRef2.id}`);


    console.log('\nDatabase seeding complete! 🎉');

  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

seedDatabase();
