import React from 'react';
import PageEditor from '../../components/PageEditor';

const ContentPage: React.FC = () => {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-8">Content Management</h2>
      <PageEditor />
    </div>
  );
};

export default ContentPage;
