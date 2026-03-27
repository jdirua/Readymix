
import React from 'react';

interface TableSkeletonLoaderProps {
  rows?: number;
  cols?: number;
}

const TableSkeletonLoader: React.FC<TableSkeletonLoaderProps> = ({ rows = 5, cols = 4 }) => {
  return (
    <div className="p-4 w-full mx-auto border border-gray-200 rounded-lg shadow">
      <div className="animate-pulse">
        {/* Table Header */}
        <div className="flex justify-between space-x-4 mb-4">
          {[...Array(cols)].map((_, i) => (
            <div key={i} className="h-4 bg-gray-300 rounded w-1/4"></div>
          ))}
        </div>
        {/* Table Body */}
        <div className="space-y-4">
          {[...Array(rows)].map((_, i) => (
            <div key={i} className="flex items-center space-x-4">
              {[...Array(cols)].map((_, j) => (
                <div key={j} className="h-4 bg-gray-300 rounded w-1/4"></div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TableSkeletonLoader;
