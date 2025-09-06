import React, { useState } from 'react';

interface IopsVolumeRow {
  id: string;
  type: string;
  provisionedIops: number;
  avgIops: number;
  monthlySpendUsd: number;
}

const sampleRows: IopsVolumeRow[] = [
  { id: 'vol-iops-1', type: 'io1', provisionedIops: 6000, avgIops: 800, monthlySpendUsd: 120.10 },
  { id: 'vol-iops-2', type: 'io2', provisionedIops: 10000, avgIops: 1500, monthlySpendUsd: 180.32 },
  { id: 'vol-iops-3', type: 'gp3', provisionedIops: 3000, avgIops: 400, monthlySpendUsd: 65.45 }
];

const StorageIOPS: React.FC = () => {
  const [filters, setFilters] = useState<{ department: string; cloudProvider: string }>({ department: '', cloudProvider: '' });
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">IOPS Optimization</h1>
          <p className="text-gray-600">Adjust provisioned IOPS to match actual workload and reduce costs</p>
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
                  <th className="text-left py-4 px-6 font-medium text-gray-900">Provisioned IOPS</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-900">Average IOPS</th>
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
                      <span className="font-medium text-gray-900">{row.provisionedIops}</span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="font-medium text-gray-900">{row.avgIops}</span>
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

export default StorageIOPS;






