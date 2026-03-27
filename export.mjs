import admin from 'firebase-admin';
import fs from 'fs';

// Path to your service account key
import serviceAccount from './serviceAccountKey.json' assert { type: 'json' };

// Initialize Firebase Admin SDK
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

const exportFirestore = async () => {
  const collections = await db.listCollections();
  const data = {};

  for (const collection of collections) {
    const collectionId = collection.id;
    const snapshot = await collection.get();
    data[collectionId] = [];
    snapshot.forEach(doc => {
      data[collectionId].push({ id: doc.id, ...doc.data() });
    });
  }

  fs.writeFileSync('firestore-backup.json', JSON.stringify(data, null, 2));
  console.log('Firestore data exported to firestore-backup.json');
  process.exit(0);
};

exportFirestore().catch(error => {
    console.error(error);
    process.exit(1);
});