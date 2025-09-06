import React, { useState } from 'react';

interface SizeVolumeRow {
  id: string;
  type: string;
  provisionedSizeGb: number;
  recommendedSizeGb: number;
  monthlySpendUsd: number;
}

const sampleRows: SizeVolumeRow[] = [
  { id: 'vol-0size1', type: 'gp3', provisionedSizeGb: 500, recommendedSizeGb: 200, monthlySpendUsd: 45.30 },
  { id: 'vol-0size2', type: 'gp2', provisionedSizeGb: 200, recommendedSizeGb: 100, monthlySpendUsd: 18.75 },
  { id: 'vol-0size3', type: 'st1', provisionedSizeGb: 1000, recommendedSizeGb: 600, monthlySpendUsd: 80.10 }
];

const StorageSize: React.FC = () => {
  const [filters, setFilters] = useState<{ department: string; cloudProvider: string }>({ department: '', cloudProvider: '' });
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">Size Optimization</h1>
          <p className="text-gray-600">Right-size volumes based on utilization to reduce spend</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-4">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <select
                value={filters.department}
                onChange={(e) => setFilters(prev => ({ ...prev, department: e.target.value }))}
                className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent min-w-[160px]"
                aria-label="Choose Department"
              >
                <option value="">Choose Department</option>
                <option value="corporate">Corporate</option>
                <option value="retailcorp">Retail Corp</option>
                <option value="admins">Administration/Security</option>
                <option value="aiml">AI/ML</option>
              </select>
            </div>
            <div className="relative">
              <select
                value={filters.cloudProvider}
                onChange={(e) => setFilters(prev => ({ ...prev, cloudProvider: e.target.value }))}
                className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent min-w-[160px]"
                aria-label="Cloud Provider"
              >
                <option value="">Cloud Provider</option>
                <option value="aws">Amazon Web Services</option>
                <option value="azure">Microsoft Azure</option>
                <option value="gcp">Google Cloud Platform</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full" role="table">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-4 px-6 font-medium text-gray-900">Volume Id</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-900">Type</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-900">Provisioned Size</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-900">Recommended Size</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-900">Monthly Spend</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {sampleRows.map((row, index) => (
                  <tr key={row.id} className={`hover:bg-gray-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-25'}`}>
                    <td className="py-4 px-6">
                      <span className="text-blue-700 font-medium">{row.id}</span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">{row.type}</span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="font-medium text-gray-900">{row.provisionedSizeGb}.00 GB</span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="font-medium text-gray-900">{row.recommendedSizeGb}.00 GB</span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="font-medium text-gray-900">$ {row.monthlySpendUsd.toFixed(2)}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StorageSize;






