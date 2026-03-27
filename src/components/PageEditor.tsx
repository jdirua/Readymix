import React, { useState, useEffect } from 'react';
import { useCollection } from 'react-firebase-hooks/firestore';
import { collection, doc, updateDoc } from 'firebase/firestore';
import { db, COLLECTIONS } from '../firebase';
import Spinner from './Spinner';

const PageEditor: React.FC = () => {
  const [pagesSnapshot, pagesLoading] = useCollection(collection(db, COLLECTIONS.PAGES));
  const [selectedPage, setSelectedPage] = useState('');
  const [pageContent, setPageContent] = useState('');
  const [pageTitle, setPageTitle] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    if (selectedPage) {
      const pageDoc = pagesSnapshot?.docs.find(doc => doc.id === selectedPage);
      if (pageDoc) {
        const data = pageDoc.data();
        setPageTitle(data.title);
        setPageContent(data.content);
      }
    }
  }, [selectedPage, pagesSnapshot]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdating(true);
    const pageDocRef = doc(db, COLLECTIONS.PAGES, selectedPage);
    try {
      await updateDoc(pageDocRef, { title: pageTitle, content: pageContent });
      alert('Page updated successfully!');
    } catch (error) {
      console.error('Error updating page: ', error);
      alert('Failed to update page.');
    }
    setIsUpdating(false);
  };

  if (pagesLoading) {
    return <Spinner />;
  }

  return (
    <div className="mt-8">
      <h3 className="text-2xl font-bold mb-4">Page Content Editor</h3>
      <select
        value={selectedPage}
        onChange={(e) => setSelectedPage(e.target.value)}
        className="w-full p-2 border rounded-lg mb-4"
      >
        <option value="" disabled>Select a page to edit</option>
        {pagesSnapshot?.docs.map(doc => (
          <option key={doc.id} value={doc.id}>{doc.data().title}</option>
        ))}
      </select>

      {selectedPage && (
        <form onSubmit={handleUpdate}>
          <div className="mb-4">
            <label className="block font-bold mb-2">Page Title</label>
            <input
              type="text"
              value={pageTitle}
              onChange={(e) => setPageTitle(e.target.value)}
              className="w-full p-2 border rounded-lg"
            />
          </div>
          <div className="mb-4">
            <label className="block font-bold mb-2">Page Content</label>
            <textarea
              value={pageContent}
              onChange={(e) => setPageContent(e.target.value)}
              className="w-full p-2 border rounded-lg h-64"
            ></textarea>
          </div>
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-lg" disabled={isUpdating}>
            {isUpdating ? 'Updating...' : 'Update Page'}
          </button>
        </form>
      )}
    </div>
  );
};

export default PageEditor;
