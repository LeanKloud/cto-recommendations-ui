import React, { useState, useEffect } from 'react';
import { fetchStorageRecommendations, StorageRecommendation } from '../api/storageRecommendations';

const StorageUnattachedDisks: React.FC = () => {
  const [selected, setSelected] = useState<Record<string, 'block' | 'object' | 'snapshot' | null>>({});
  const [filters, setFilters] = useState({ department: '', application: '', cloudProvider: '' });
  const [storageRecommendations, setStorageRecommendations] = useState<StorageRecommendation[]>([]);
  const [applications, setApplications] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchStorageRecommendations({
      department: filters.department || undefined,
      application: filters.application || undefined,
      provider: (filters.cloudProvider as 'aws' | 'azure' | 'gcp') || undefined,
    })
      .then((data) => {
        setStorageRecommendations(data);
        // Extract unique application names for dropdown
        const appNames = Array.from(new Set(data.map(r => r.application_name).filter(Boolean)));
        setApplications(appNames);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [filters.department, filters.application, filters.cloudProvider]);

  const getSelected = (id: string): 'block' | 'object' | 'snapshot' | null => (id in selected ? selected[id] : null);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">Unattached Disks</h1>
          <p className="text-gray-600">Identify unattached EBS volumes and optimize storage spend</p>
        </div>
        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-4">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <select
                value={filters.department}
                onChange={(e) => setFilters(prev => ({ ...prev, department: e.target.value, application: '' }))}
                className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent min-w-[160px]"
                aria-label="Choose Department"
              >
                <option value="">Choose Department</option>
                {/* Example department options, replace with actual if available */}
                <option value="1">Corporate</option>
                <option value="2">Retail Corp</option>
                <option value="3">Administration/Security</option>
                <option value="4">AI/ML</option>
              </select>
            </div>
            <div className="relative">
              <select
                value={filters.application}
                onChange={(e) => setFilters(prev => ({ ...prev, application: e.target.value }))}
                className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent min-w-[160px]"
                aria-label="Application"
                disabled={!applications.length}
              >
                <option value="">Application</option>
                {applications.map(app => (
                  <option key={app} value={app}>{app}</option>
                ))}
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
                <option value="aws">AWS</option>
                <option value="azure">Azure</option>
                <option value="gcp">GCP</option>
              </select>
            </div>
          </div>
        </div>
        {loading ? (
          <div className="text-center py-8 text-gray-500">Loading...</div>
        ) : error ? (
          <div className="text-center py-8 text-red-500">{error}</div>
        ) : (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full" role="table">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-4 px-6 font-medium text-gray-900">Storage Id</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-900">Type</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-900">Application</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-900">Host Asset</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-900">Provisioned Size</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-900">Consumed Size</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-900">Provider</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-900">Current Cost/Month</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-900">Currency</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-900">Throughput Idle %</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-900">Total Throughput</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {storageRecommendations.map((row, index) => {
                  const sel = getSelected(row.storage_id);
                  const details = sel ? row.recommendations[sel] : null;
                  const maxBar = details ? Math.max(details.currentSpend, details.recommendedSpend, details.alternativeSpend || 0.01) : 1;
                  const barHeight = (v: number) => `${(v / (maxBar || 1)) * 120}px`;
                  return (
                    <React.Fragment key={row.storage_id}>
                      <tr className={`hover:bg-gray-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-25'}`}>
                        <td className="py-4 px-6"><span className="text-blue-700 font-medium">{row.storage_id}</span></td>
                        <td className="py-4 px-6">{row.storage_type}</td>
                        <td className="py-4 px-6">{row.application_name}</td>
                        <td className="py-4 px-6">{row.host_asset}</td>
                        <td className="py-4 px-6">{row.provisioned_size}</td>
                        <td className="py-4 px-6">{row.consumed_size}</td>
                        <td className="py-4 px-6">{row.provider_name}</td>
                        <td className="py-4 px-6">{row.current_cost_per_month}</td>
                        <td className="py-4 px-6">{row.currency_code}</td>
                        <td className="py-4 px-6">{row.throughput_idle_pct}</td>
                        <td className="py-4 px-6">{row.total_throughput}</td>
                      </tr>
                      <tr className="bg-white">
                        <td colSpan={11} className="px-6 pb-4">
                          <div className="flex items-stretch border rounded-md overflow-hidden">
                            <button
                              className={`flex-1 text-left px-4 py-3 text-sm ${sel === 'block' ? 'bg-gray-100 font-medium' : 'bg-white hover:bg-gray-50'} border-r`}
                              onClick={() => setSelected((p) => ({ ...p, [row.storage_id]: p[row.storage_id] === 'block' ? null : 'block' }))}
                            >
                              Block Recommendation
                            </button>
                            <button
                              className={`flex-1 text-left px-4 py-3 text-sm ${sel === 'object' ? 'bg-gray-100 font-medium' : 'bg-white hover:bg-gray-50'} border-r`}
                              onClick={() => setSelected((p) => ({ ...p, [row.storage_id]: p[row.storage_id] === 'object' ? null : 'object' }))}
                            >
                              Object Recommendation
                            </button>
                            <button
                              className={`flex-1 text-left px-4 py-3 text-sm ${sel === 'snapshot' ? 'bg-gray-100 font-medium' : 'bg-white hover:bg-gray-50'}`}
                              onClick={() => setSelected((p) => ({ ...p, [row.storage_id]: p[row.storage_id] === 'snapshot' ? null : 'snapshot' }))}
                            >
                              Snapshot Recommendation
                            </button>
                          </div>
                          {details && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
                              <div>
                                <div className="grid grid-cols-2 gap-6 text-sm">
                                  <div className="text-gray-600">Suggested type:</div>
                                  <div className="text-gray-900">{details.recommendedType}</div>
                                  <div className="text-gray-600">Spend per month:</div>
                                  <div className="text-gray-900">{details.recommendedSpend}</div>
                                  <div className="text-gray-600">Savings over current usage:</div>
                                  <div className="text-gray-900">{details.savingsOverCurrent}</div>
                                  <div className="text-gray-600">Transfer time(backup and restore) upto:</div>
                                  <div className="text-gray-900">{details.transferTime}</div>
                                </div>
                              </div>
                              <div>
                                <div className="flex items-end space-x-6 h-36">
                                  <div className="flex flex-col items-center">
                                    <div className="bg-red-500 w-24" style={{ height: barHeight(details.currentSpend) }}></div>
                                    <div className="text-xs text-gray-600 mt-2">Current Spend</div>
                                  </div>
                                  <div className="flex flex-col items-center">
                                    <div className="bg-green-500 w-24" style={{ height: barHeight(details.recommendedSpend) }}></div>
                                    <div className="text-xs text-gray-600 mt-2">Recommended Spend</div>
                                  </div>
                                  <div className="flex flex-col items-center">
                                    <div className="bg-blue-500 w-24" style={{ height: barHeight(details.alternativeSpend) }}></div>
                                    <div className="text-xs text-gray-600 mt-2">Alternative Spend</div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </td>
                      </tr>
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
        )}
      </div>
    </div>
  );
};

export default StorageUnattachedDisks;


