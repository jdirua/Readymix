import React from 'react';
import Submissions from '../../components/Submissions';
import { COLLECTIONS } from '../../firebase';
import { useFirestore } from '../../hooks/useFirestore';

const SubmissionsPage: React.FC = () => {
  const { deleteDocument, moveDocument } = useFirestore();

  return (
    <div>
      <h2 className="text-3xl font-bold mb-8">Submissions</h2>
      <div className="space-y-8">
        <Submissions 
          collectionName={COLLECTIONS.CONTACT_SUBMISSIONS} 
          onDelete={(id) => deleteDocument(COLLECTIONS.CONTACT_SUBMISSIONS, id)}
          onArchive={(id) => moveDocument(COLLECTIONS.CONTACT_SUBMISSIONS, COLLECTIONS.ARCHIVED_CONTACT_SUBMISSIONS, id)}
        />
        <Submissions 
          collectionName={COLLECTIONS.QUOTE_REQUESTS} 
          onDelete={(id) => deleteDocument(COLLECTIONS.QUOTE_REQUESTS, id)}
          onArchive={(id) => moveDocument(COLLECTIONS.QUOTE_REQUESTS, COLLECTIONS.ARCHIVED_QUOTE_REQUESTS, id)}
        />
        <Submissions 
          collectionName={COLLECTIONS.ARCHIVED_CONTACT_SUBMISSIONS} 
          onDelete={(id) => deleteDocument(COLLECTIONS.ARCHIVED_CONTACT_SUBMISSIONS, id)}
          onArchive={async () => {}}
          onUnarchive={(id) => moveDocument(COLLECTIONS.ARCHIVED_CONTACT_SUBMISSIONS, COLLECTIONS.CONTACT_SUBMISSIONS, id)}
          isArchived={true}
        />
         <Submissions 
          collectionName={COLLECTIONS.ARCHIVED_QUOTE_REQUESTS} 
          onDelete={(id) => deleteDocument(COLLECTIONS.ARCHIVED_QUOTE_REQUESTS, id)}
          onArchive={async () => {}}
          onUnarchive={(id) => moveDocument(COLLECTIONS.ARCHIVED_QUOTE_REQUESTS, COLLECTIONS.QUOTE_REQUESTS, id)}
          isArchived={true}
        />
      </div>
    </div>
  );
};

export default SubmissionsPage;
