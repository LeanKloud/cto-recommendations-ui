import React, { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import AwsLogo from '../assets/aws.png';
import AzureLogo from '../assets/azure.png';
import GcpLogo from '../assets/gcp.png';

const applications = [
  { name: 'Application 1', account: '12345', provider: 'aws' as const },
  { name: 'Application 2', account: '12345', provider: 'azure' as const },
  { name: 'Application 3', account: '12345', provider: 'gcp' as const },
];

const providerLogos = {
  aws: AwsLogo,
  azure: AzureLogo,
  gcp: GcpLogo,
};

const ApplicationRecommendations: React.FC = () => {
  const [filters, setFilters] = useState({
    department: '',
    application: '',
    cloudProvider: ''
  });
  const [applicationsData] = useState(applications);

  // Mock departments data
  const departments = [
    { id: '1', name: 'Corporate' },
    { id: '2', name: 'Retail Corp' },
    { id: '3', name: 'Administration/Security' },
    { id: '4', name: 'AI/ML' }
  ];

  // Mock applications list for dropdown
  const applicationOptions = [
    { id: 'app1', name: 'Application 1' },
    { id: 'app2', name: 'Application 2' },
    { id: 'app3', name: 'Application 3' },
  ];

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    // This is where you would fetch data based on filters
    // For now, we'll just log the filters
    console.log('Filters changed:', filters);
  }, [filters]);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Recommendations</h1>
          <p className="text-lg text-gray-600 mt-2">Cloud optimization insights across AWS, Azure, and GCP</p>
        </header>

        <div className="flex space-x-4 mb-6">
          <div className="relative">
            <select 
              name="department"
              value={filters.department}
              onChange={handleFilterChange}
              className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Departments</option>
              {departments.map(dep => (
                <option key={dep.id} value={dep.id}>{dep.name}</option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
          <div className="relative">
            <select 
              name="application"
              value={filters.application}
              onChange={handleFilterChange}
              className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Application Name</option>
              {applicationOptions.map(app => (
                <option key={app.id} value={app.name}>{app.name}</option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
          <div className="relative">
            <select 
              name="cloudProvider"
              value={filters.cloudProvider}
              onChange={handleFilterChange}
              className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Cloud Provider</option>
              <option value="aws">AWS</option>
              <option value="azure">Azure</option>
              <option value="gcp">GCP</option>
            </select>
            <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        <div className="space-y-4">
          {applicationsData.map((app) => (
            <div key={app.name} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">{app.name}</h2>
                <p className="text-gray-600">Cloud Account No: {app.account}</p>
              </div>
              <div className="flex items-center space-x-8">
                <img src={providerLogos[app.provider]} alt={app.provider} className="h-8" />
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50">
                  View Recommendations
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ApplicationRecommendations;
