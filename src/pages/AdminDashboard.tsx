import React from 'react';
import { useCollection } from 'react-firebase-hooks/firestore';
import { collection, query, where, Timestamp, type QuerySnapshot, type DocumentData, type QueryDocumentSnapshot } from 'firebase/firestore';
import { db, COLLECTIONS } from '../firebase';
import Spinner from '../components/Spinner';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const AdminDashboard: React.FC = () => {
  const sevenDaysAgo = Timestamp.fromDate(new Date(Date.now() - 7 * 24 * 60 * 60 * 1000));

  const [submissionsSnapshot, submissionsLoading] = useCollection(
    query(collection(db, COLLECTIONS.CONTACT_SUBMISSIONS), where('timestamp', '>=', sevenDaysAgo))
  );
  const [quotesSnapshot, quotesLoading] = useCollection(
    query(collection(db, COLLECTIONS.QUOTE_REQUESTS), where('timestamp', '>=', sevenDaysAgo))
  );

  if (submissionsLoading || quotesLoading) {
    return <Spinner />;
  }

  const processData = (snapshot: QuerySnapshot<DocumentData> | undefined) => {
    const data: { [key: string]: number } = {};
    snapshot?.docs.forEach((doc: QueryDocumentSnapshot<DocumentData>) => {
      const timestamp = doc.data().timestamp.toDate();
      const date = timestamp.toLocaleDateString();
      if (data[date]) {
        data[date]++;
      } else {
        data[date] = 1;
      }
    });
    return data;
  };

  const submissionsData = processData(submissionsSnapshot);
  const quotesData = processData(quotesSnapshot);

  const chartData = Object.keys({ ...submissionsData, ...quotesData }).map(date => ({
    date,
    submissions: submissionsData[date] || 0,
    quotes: quotesData[date] || 0,
  }));

  return (
    <div>
      <h2 className="text-3xl font-bold mb-8">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-4 rounded-lg shadow-md">
          <h4 className="font-bold text-lg">Total Contact Submissions (Last 7 Days)</h4>
          <p className="text-3xl font-bold">{submissionsSnapshot?.docs.length ?? 0}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md">
          <h4 className="font-bold text-lg">Total Quote Requests (Last 7 Days)</h4>
          <p className="text-3xl font-bold">{quotesSnapshot?.docs.length ?? 0}</p>
        </div>
      </div>
      <div className="bg-white p-4 rounded-lg shadow-md">
        <h4 className="font-bold text-lg mb-4">Submissions Over Time (Last 7 Days)</h4>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="submissions" stroke="#8884d8" />
            <Line type="monotone" dataKey="quotes" stroke="#82ca9d" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AdminDashboard;
