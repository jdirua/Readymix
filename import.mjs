import admin from 'firebase-admin';
import fs from 'fs';

// Path to your service account key
import serviceAccount from './serviceAccountKey.json' assert { type: 'json' };

// Initialize Firebase Admin SDK
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

const importFirestore = async () => {
  const data = JSON.parse(fs.readFileSync('firestore-backup.json', 'utf8'));

  for (const collectionId in data) {
    if (data.hasOwnProperty(collectionId)) {
      const collectionRef = db.collection(collectionId);
      for (const docData of data[collectionId]) {
        const { id, ...rest } = docData;
        await collectionRef.doc(id).set(rest);
      }
    }
  }

  console.log('Firestore data imported successfully.');
  process.exit(0);
};

importFirestore().catch(error => {
    console.error(error);
    process.exit(1);
});