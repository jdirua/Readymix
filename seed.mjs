
import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { readFileSync } from 'fs';

const serviceAccount = JSON.parse(readFileSync('./serviceAccountKey.json'));
const seed_pages_home = JSON.parse(readFileSync('./seed_pages_home.json'));
const seed_pages_about = JSON.parse(readFileSync('./seed_pages_about.json'));
const seed_pages_quality = JSON.parse(readFileSync('./seed_pages_quality.json'));
const seed_pages_contact = JSON.parse(readFileSync('./seed_pages_contact.json'));
const seed_pages_projects = JSON.parse(readFileSync('./seed_pages_projects.json'));
const seed_pages_services = JSON.parse(readFileSync('./seed_pages_services.json'));
const seed_products_standard = JSON.parse(readFileSync('./seed_products_standard.json'));
const seed_products_structural = JSON.parse(readFileSync('./seed_products_structural.json'));
const seed_services_supply = JSON.parse(readFileSync('./seed_services_supply.json'));
const seed_services_equipment = JSON.parse(readFileSync('./seed_services_equipment.json'));
const seed_locations_lae = JSON.parse(readFileSync('./seed_locations_lae.json'));
const seed_locations_portmoresby = JSON.parse(readFileSync('./seed_locations_portmoresby.json'));

initializeApp({
  credential: cert(serviceAccount)
});

const db = getFirestore();

async function seedCollection(collectionName, data) {
  const collectionRef = db.collection(collectionName);
  const promises = data.map(async (doc) => {
    await collectionRef.doc(doc.id).set(doc);
  });
  return Promise.all(promises);
}

async function seed() {
  await seedCollection('pages', [
    seed_pages_home,
    seed_pages_about,
    seed_pages_quality,
    seed_pages_contact,
    seed_pages_projects,
    seed_pages_services
  ]);
  await seedCollection('products', [
    seed_products_standard,
    seed_products_structural
  ]);
  await seedCollection('services', [
    seed_services_supply,
    seed_services_equipment
  ]);
  await seedCollection('locations', [
    seed_locations_lae,
    seed_locations_portmoresby
  ]);
}

seed().then(() => {
  console.log('Seeding complete!');
  process.exit(0);
}).catch((error) => {
  console.error('Error seeding database:', error);
  process.exit(1);
});
