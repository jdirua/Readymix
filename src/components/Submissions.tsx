import React from 'react';
import { useCollection } from 'react-firebase-hooks/firestore';
import { collection } from 'firebase/firestore';
import { db } from '../firebase';
import Spinner from './Spinner';
import { Trash2, Archive, Inbox } from 'lucide-react';

interface Submission {
  id: string;
  [key: string]: any;
}

interface SubmissionsProps {
  collectionName: string;
  onDelete: (id: string) => Promise<void>;
  onArchive: (id: string) => Promise<void>;
  onUnarchive?: (id: string) => Promise<void>;
  isArchived?: boolean;
}

const Submissions: React.FC<SubmissionsProps> = ({ 
  collectionName, 
  onDelete, 
  onArchive, 
  onUnarchive, 
  isArchived = false 
}) => {
  const [snapshot, loading] = useCollection(collection(db, collectionName));

  if (loading) {
    return <Spinner />;
  }

  const submissions: Submission[] = snapshot ? snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) : [];

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-2xl font-bold mb-4">{isArchived ? 'Archived' : 'New'} Submissions</h3>
      {submissions.length > 0 ? (
        <ul className="space-y-4">
          {submissions.map(submission => (
            <li key={submission.id} className="p-4 border rounded-lg hover:bg-gray-50">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-bold text-lg text-primary">{submission.name} - {submission.projectType}</p>
                  <p className="text-gray-600">{submission.email}</p>
                  {submission.phone && <p className="text-gray-600">{submission.phone}</p>}
                  <p className="mt-2 text-sm text-gray-800 bg-gray-100 p-2 rounded">{submission.message}</p>
                </div>
                <div className="flex items-center space-x-2 ml-4">
                  {!isArchived && onArchive && (
                    <button 
                      onClick={() => onArchive(submission.id)} 
                      className="p-2 text-gray-500 hover:text-green-600 rounded-full hover:bg-gray-100 transition-colors"
                      aria-label="Archive submission"
                    >
                      <Archive className="w-5 h-5" />
                    </button>
                  )}
                  {isArchived && onUnarchive && (
                     <button 
                      onClick={() => onUnarchive(submission.id)} 
                      className="p-2 text-gray-500 hover:text-blue-600 rounded-full hover:bg-gray-100 transition-colors"
                      aria-label="Unarchive submission"
                    >
                      <Inbox className="w-5 h-5" />
                    </button>
                  )}
                   <button 
                    onClick={() => onDelete(submission.id)} 
                    className="p-2 text-gray-500 hover:text-red-600 rounded-full hover:bg-gray-100 transition-colors"
                    aria-label="Delete submission"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p>No {isArchived ? 'archived' : 'new'} submissions.</p>
      )}
    </div>
  );
};

export default Submissions;
