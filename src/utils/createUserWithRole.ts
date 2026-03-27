import { doc, setDoc } from 'firebase/firestore';
import { db, COLLECTIONS } from '../firebase';

// NOTE: This is a placeholder for a real admin management interface.
// In a real application, you would have a secure way to manage user roles.

const CreateUserWithRole = async (uid: string, isAdmin: boolean) => {
  try {
    await setDoc(doc(db, COLLECTIONS.USERS, uid), {
      isAdmin: isAdmin
    });
    console.log(`User with UID: ${uid} has been assigned isAdmin: ${isAdmin}`);
  } catch (error) {
    console.error("Error creating user with role:", error);
  }
};

export default CreateUserWithRole;
