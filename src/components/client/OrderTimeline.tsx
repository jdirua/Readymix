
import React from 'react';

interface TimelineEvent {
  status: string;
  timestamp: { seconds: number };
  notes: string;
}

interface OrderTimelineProps {
  history: TimelineEvent[];
}

const OrderTimeline: React.FC<OrderTimelineProps> = ({ history }) => {
  if (!history || history.length === 0) {
    return <p>No history available.</p>;
  }

  return (
    <ol className="relative border-l border-gray-200 dark:border-gray-700 ml-4">
      {history.map((event, index) => (
        <li key={index} className="mb-10 ml-6">
          <span className="absolute flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full -left-3 ring-8 ring-white dark:ring-gray-900 dark:bg-blue-900">
            {/* Icon can be dynamic based on status */}
            <svg className="w-2.5 h-2.5 text-blue-800 dark:text-blue-300" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                <path d="M20 4a2 2 0 0 0-2-2h-2V1a1 1 0 0 0-2 0v1h-3V1a1 1 0 0 0-2 0v1H6V1a1 1 0 0 0-2 0v1H2a2 2 0 0 0-2 2v2h20V4Z"/>
                <path d="M0 18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8H0v10Zm5-8h10a1 1 0 0 1 0 2H5a1 1 0 0 1 0-2Z"/>
            </svg>
          </span>
          <h3 className="flex items-center mb-1 text-lg font-semibold text-gray-900 dark:text-white">
            {event.status}
          </h3>
          <time className="block mb-2 text-sm font-normal leading-none text-gray-400 dark:text-gray-500">
            {new Date(event.timestamp.seconds * 1000).toLocaleString()}
          </time>
          <p className="mb-4 text-base font-normal text-gray-500 dark:text-gray-400">
            {event.notes}
          </p>
        </li>
      ))}
    </ol>
  );
};

export default OrderTimeline;
