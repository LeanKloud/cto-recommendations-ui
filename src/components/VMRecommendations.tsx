import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp, ArrowUp, ArrowDown } from 'lucide-react';

interface VMRecommendation {
  id: string;
  applicationName: string;
  currentServer: string;
  spend: number;
  savings: number;
  savingsPercentage: number;
  efficiency: number;
  expanded?: boolean;
  familyType: string;
  currentSpend: number;
  proposedSpend: number;
  uptime: number;
  currentUtilization: number;
  proposedUtilization: number;
  recommendationType: 'safe' | 'alternate';
  maxCpuUsage: number;
  maxMemoryUsage: number;
  maxNetworkThroughput: number;
}

// API Response Interfaces
interface ApiServer {
  hw_family_name: string;
  asset_id: string | null;
  is_reserved: boolean;
  is_conservative: boolean;
  monthly_downtime_pct: number;
  monthly_spend: number;
  monthly_unutilized: number;
  monthly_saving: number;
  currency_code: string;
  provider: string;
}

interface ApiRecommendationData {
  application_name: string;
  current_server: ApiServer;
  conservative_reco: ApiServer[];
  alternate_reco: ApiServer[];
}

type ApiResponse = ApiRecommendationData[];

const VMRecommendations: React.FC = () => {
  const [sortField, setSortField] = useState<'spend' | 'savings' | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [recommendationView, setRecommendationView] = useState<string>('all');
  const [filters, setFilters] = useState({
    department: '',
    application: '',
    cloudProvider: ''
  });
  const [selectedRecommendations, setSelectedRecommendations] = useState<{[key: string]: string}>({});
  const [rejectionReason, setRejectionReason] = useState<string>('');
  // State for Safe/Alt toggle for each recommendation
  const [toggleStates, setToggleStates] = useState<{[key: string]: 'safe' | 'alt'}>({});
  
  // State for dropdown visibility
  const [dropdownStates, setDropdownStates] = useState<{[key: string]: boolean}>({});

  const [recommendations, setRecommendations] = useState<VMRecommendation[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [applications, setApplications] = useState<string[]>([]);
  const departments: { id: string; name: string }[] = [
    { id: '1', name: 'Corporate' },
    { id: '2', name: 'Retail Corp' },
    { id: '3', name: 'Administration/Security' },
    { id: '4', name: 'AI/ML' }
  ];


  // Reusable fetcher that respects filters and populates applications
  const fetchRecommendations = async () => {
    try {
      setLoading(true);
      setError(null);

      const params = new URLSearchParams();
      if (filters.department) params.set('department', filters.department);
      if (filters.application) params.set('application', filters.application);
      if (filters.cloudProvider) params.set('provider', filters.cloudProvider);

      const url = `/api/optimization/recommendations/ec2/exclusive${params.toString() ? `?${params.toString()}` : ''}`;

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include'
      });

      if (!response.ok) {
        if (response.status === 500) {
          throw new Error('Server error: Missing session configuration. Please ensure you are properly logged in.');
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const apiData: ApiResponse = await response.json();
      const transformedData = transformApiDataToVMRecommendations(apiData);
      setRecommendations(transformedData);

      // Populate applications from response
      const uniqueApps = Array.from(new Set(apiData.map(item => item.application_name))).sort();
      setApplications(uniqueApps);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while fetching data');
      console.error('Error fetching data:', err);
      setRecommendations([]);
      setApplications([]);
    } finally {
      setLoading(false);
    }
  };

  // Default load and re-fetch on filter change
  useEffect(() => {
    fetchRecommendations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.department, filters.application, filters.cloudProvider]);

  // Data transformation function to convert API response to VM recommendation format
  const transformApiDataToVMRecommendations = (apiData: ApiResponse): VMRecommendation[] => {
    return apiData.map((data, index) => {
      // Get the first conservative recommendation as the primary recommendation
      const conservativeReco = data.conservative_reco[0];
      const alternateReco = data.alternate_reco[0];
      
      // Use conservative recommendation as primary, fallback to alternate if no conservative
      const primaryReco = conservativeReco || alternateReco;
      
      // Calculate derived values from API data
      const currentSpend = data.current_server.monthly_spend;
      const proposedSpend = primaryReco?.monthly_spend || currentSpend * 0.8;
      const savings = primaryReco?.monthly_saving || Math.abs(currentSpend - proposedSpend);
      const savingsPercentage = currentSpend > 0 ? (savings / currentSpend) * 100 : 0;
      
      // Calculate uptime from downtime percentage
      const uptime = 100 - data.current_server.monthly_downtime_pct;
      
      // Mock values for fields not provided by API
      const mockValues = {
        efficiency: Math.floor(Math.random() * 40) + 60, // 60-100%
        currentUtilization: Math.floor(Math.random() * 50) + 30, // 30-80%
        proposedUtilization: Math.floor(Math.random() * 30) + 70, // 70-100%
        maxCpuUsage: Math.floor(Math.random() * 20) + 80, // 80-100%
        maxMemoryUsage: Math.floor(Math.random() * 20) + 70, // 70-90%
        maxNetworkThroughput: Math.floor(Math.random() * 500) + 500, // 500-1000 Mbps
      };

      return {
        id: data.current_server.asset_id || `vm-${index}`,
        applicationName: data.application_name,
        currentServer: data.current_server.hw_family_name,
        spend: currentSpend,
        savings: savings,
        savingsPercentage: Math.round(savingsPercentage),
        efficiency: mockValues.efficiency,
        familyType: primaryReco?.hw_family_name || data.current_server.hw_family_name,
        currentSpend: currentSpend,
        proposedSpend: proposedSpend,
        uptime: uptime,
        currentUtilization: mockValues.currentUtilization,
        proposedUtilization: mockValues.proposedUtilization,
        recommendationType: conservativeReco ? 'safe' : 'alternate',
        maxCpuUsage: mockValues.maxCpuUsage,
        maxMemoryUsage: mockValues.maxMemoryUsage,
        maxNetworkThroughput: mockValues.maxNetworkThroughput,
      };
    });
  };

  const handleSort = (field: 'spend' | 'savings') => {
    const newDirection = sortField === field && sortDirection === 'desc' ? 'asc' : 'desc';
    setSortField(field);
    setSortDirection(newDirection);

    const sorted = [...recommendations].sort((a, b) => {
      const aValue = a[field];
      const bValue = b[field];
      return newDirection === 'desc' ? bValue - aValue : aValue - bValue;
    });

    setRecommendations(sorted);
  };

  const toggleExpanded = (id: string) => {
    setRecommendations(prev =>
      prev.map(item =>
        item.id === id ? { ...item, expanded: !item.expanded } : { ...item, expanded: false }
      )
    );
  };

  const handleFilterChange = (filterType: string, value: string) => {
    // Reset dependent filters
    if (filterType === 'department') {
      setFilters(prev => ({ ...prev, department: value, application: '' }));
      return;
    }
    setFilters(prev => ({ ...prev, [filterType]: value }));
  };

  const applyFilters = () => {
    fetchRecommendations();
  };

  // Filter recommendations based on selected filters
  const filteredRecommendations = recommendations.filter(item => {
    // Apply recommendation view filter with proper logic
    if (recommendationView === 'safe' && item.recommendationType !== 'safe') {
      return false;
    }
    if (recommendationView === 'alternative' && item.recommendationType !== 'alternate') {
      return false;
    }
    return true;
  });

  // Check if filtered results are empty for display messages
  const hasResults = filteredRecommendations.length > 0;
  const isFiltered = recommendationView !== 'all';

  const handleAccept = (id: string) => {
    console.log(`Accepted recommendation for ${id}`);
  };

  const handleReject = (id: string) => {
    console.log(`Rejected recommendation for ${id} with reason: ${rejectionReason}`);
  };

  const handleSubmit = (id: string) => {
    console.log(`Submitted rejection for ${id} with reason: ${rejectionReason}`);
  };

  const handleRecommendationChange = (id: string, value: string) => {
    setSelectedRecommendations(prev => ({
      ...prev,
      [id]: value
    }));
  };

  // Handle Safe/Alt toggle for each recommendation
  const handleToggleChange = (id: string, value: 'safe' | 'alt') => {
    setToggleStates(prev => ({
      ...prev,
      [id]: value
    }));
  };

  // Handle dropdown toggle - only closes when clicking the same trigger
  const handleDropdownToggle = (id: string) => {
    setDropdownStates(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Get current toggle state for a recommendation (defaults to 'safe')
  const getCurrentToggleState = (id: string): 'safe' | 'alt' => {
    return toggleStates[id] || 'safe';
  };

  // This component previously used a helper that is no longer needed.
  // Donut chart component
  const DonutChart: React.FC<{ percentage: number; color: string; size?: number }> = ({ 
    percentage, 
    color, 
    size = 80 
  }) => {
    const radius = (size - 8) / 2;
    const circumference = 2 * Math.PI * radius;
    const strokeDasharray = circumference;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
      <div className="relative inline-flex items-center justify-center">
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#e5e7eb"
            strokeWidth="8"
            fill="transparent"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={color}
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-300"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-semibold text-gray-900">{percentage}%</span>
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900 mb-2">VM Recommendations</h1>
              <p className="text-gray-600">Optimize your virtual machine configurations for better performance and cost savings</p>
            </div>
            <button
              onClick={() => {
                setLoading(true);
                setError(null);
                fetchRecommendations()
                  .then(response => {
                    return response;
                  })
                  .catch(err => {
                    setError(err instanceof Error ? err.message : 'An error occurred while fetching data');
                    console.error('Error fetching data:', err);
                    setRecommendations([]);
                  })
                  .finally(() => {
                    setLoading(false);
                  });
              }}
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Refreshing...' : 'Refresh Data'}
            </button>
          </div>
        </div>

        {/* Recommendation View Toggle */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-gray-700">View:</span>
              <div className="relative">
                <select
                  value={recommendationView}
                  onChange={(e) => setRecommendationView(e.target.value)}
                  className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent min-w-[200px]"
                  aria-label="Recommendation View"
                >
                  <option value="all">All Recommendations</option>
                  <option value="safe">Safe Recommendation</option>
                  <option value="alternate">Alternative Recommendation</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
            <div className="text-sm text-gray-600">
              Showing {filteredRecommendations.length} of {recommendations.length} recommendations
            </div>
          </div>
        </div>

        {/* Filter Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {/* Department Filter */}
              <div className="relative">
                <select
                  value={filters.department}
                  onChange={(e) => handleFilterChange('department', e.target.value)}
                  className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent min-w-[160px]"
                  aria-label="Choose Department"
                >
                  <option value="">Choose Department</option>
                  {departments.map((d) => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>

              {/* Application Filter */}
              <div className="relative">
                <select
                  value={filters.application}
                  onChange={(e) => handleFilterChange('application', e.target.value)}
                  className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent min-w-[160px]"
                  aria-label="Choose Application"
                >
                  <option value="">Choose Application</option>
                  {applications.map(app => (
                    <option key={app} value={app}>{app}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>

              {/* Cloud Provider Filter */}
              <div className="relative">
                <select
                  value={filters.cloudProvider}
                  onChange={(e) => handleFilterChange('cloudProvider', e.target.value)}
                  className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent min-w-[160px]"
                  aria-label="Cloud Provider"
                >
                  <option value="">Cloud Provider</option>
                  <option value="aws">Amazon Web Services</option>
                  <option value="azure">Microsoft Azure</option>
                  <option value="gcp">Google Cloud Platform</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Filter Button */}
            <button
              onClick={applyFilters}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Filter
            </button>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          {loading ? (
            <div className="p-12 text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <div className="mt-4 text-gray-600">Loading VM recommendations...</div>
            </div>
          ) : error ? (
            <div className="p-12 text-center">
              <div className="text-red-600 text-lg mb-2">Error loading data</div>
              <div className="text-gray-600 text-sm mb-4">{error}</div>
              <div className="text-gray-500 text-xs">Please check your connection and try again</div>
            </div>
          ) : recommendations.length === 0 ? (
            // Empty state message when no recommendations at all
            <div className="p-12 text-center">
              <div className="text-gray-500 text-lg mb-2">No VM recommendations available</div>
              <div className="text-gray-400 text-sm">No recommendations found for your current configuration</div>
            </div>
          ) : !hasResults && isFiltered ? (
            // Empty state message when no results found for specific filter
            <div className="p-12 text-center">
              <div className="text-gray-500 text-lg mb-2">
                {recommendationView === 'safe' 
                  ? 'No safe recommendations available' 
                  : 'No alternative recommendations available'
                }
              </div>
              <div className="text-gray-400 text-sm">
                Try selecting "All Recommendations" to see all available options.
              </div>
            </div>
          ) : (
            // Normal table display when results exist
            <div className="overflow-x-auto">
              <table className="w-full" role="table">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left py-4 px-6 font-medium text-gray-900" scope="col">
                      <div className="flex items-center space-x-2">
                        <ArrowUp className="w-4 h-4 text-blue-500" />
                        <span>Application Name</span>
                      </div>
                    </th>
                    <th className="text-left py-4 px-6 font-medium text-gray-900" scope="col">
                      <div className="flex items-center space-x-2">
                        <ArrowUp className="w-4 h-4 text-blue-500" />
                        <span>Current Server</span>
                      </div>
                    </th>
                    <th 
                      className="text-left py-4 px-6 font-medium text-gray-900 cursor-pointer hover:bg-gray-100 transition-colors" 
                      scope="col"
                      onClick={() => handleSort('spend')}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => e.key === 'Enter' && handleSort('spend')}
                      aria-label="Sort by Spend"
                    >
                      <div className="flex items-center space-x-2">
                        <ArrowUp className="w-4 h-4 text-blue-500" />
                        <span>Spend</span>
                        {sortField === 'spend' ? (
                          sortDirection === 'desc' ? <ArrowDown className="w-4 h-4" /> : <ArrowUp className="w-4 h-4" />
                        ) : (
                          <ArrowDown className="w-4 h-4 text-gray-400" />
                        )}
                      </div>
                    </th>
                    <th 
                      className="text-left py-4 px-6 font-medium text-gray-900 cursor-pointer hover:bg-gray-100 transition-colors" 
                      scope="col"
                      onClick={() => handleSort('savings')}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => e.key === 'Enter' && handleSort('savings')}
                      aria-label="Sort by Savings"
                    >
                      <div className="flex items-center space-x-2">
                        <ArrowUp className="w-4 h-4 text-blue-500" />
                        <span>Savings</span>
                        {sortField === 'savings' ? (
                          sortDirection === 'desc' ? <ArrowDown className="w-4 h-4" /> : <ArrowUp className="w-4 h-4" />
                        ) : (
                          <ArrowDown className="w-4 h-4 text-gray-400" />
                        )}
                      </div>
                    </th>
                    <th className="text-left py-4 px-6 font-medium text-gray-900" scope="col">
                      <div className="flex items-center space-x-2">
                        <ArrowUp className="w-4 h-4 text-blue-500" />
                        <span>Efficiency</span>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredRecommendations.map((item, index) => (
                    <React.Fragment key={item.id}>
                      <tr 
                        className={`hover:bg-gray-50 transition-colors ${
                          index % 2 === 0 ? 'bg-white' : 'bg-gray-25'
                        }`}
                      >
                        {/* Application Name */}
                        <td className="py-4 px-6">
                          <button
                            onClick={() => toggleExpanded(item.id)}
                            className="flex items-center space-x-2 text-left hover:text-blue-600 transition-colors"
                            aria-expanded={item.expanded}
                            aria-label={`${item.expanded ? 'Collapse' : 'Expand'} ${item.applicationName} details`}
                          >
                            {item.expanded ? (
                              <ChevronUp className="w-4 h-4 text-gray-400" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-gray-400" />
                            )}
                            <span className="font-medium text-gray-900">{item.applicationName}</span>
                          </button>
                        </td>

                        {/* Current Server */}
                        <td className="py-4 px-6">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                            {item.currentServer}
                          </span>
                        </td>

                        {/* Spend */}
                        <td className="py-4 px-6">
                          <span className="font-medium text-gray-900">
                            ${item.currentSpend}
                          </span>
                        </td>

                        {/* Savings */}
                        <td className="py-4 px-6">
                          <div className="flex items-center space-x-2">
                            <ArrowUp className="w-4 h-4 text-blue-600" />
                            <span className="font-medium text-gray-900">
                              ${item.savings.toLocaleString()}
                            </span>
                            <span className="text-sm text-blue-600 font-medium">
                              {item.savingsPercentage}% more savings
                            </span>
                          </div>
                        </td>

                        {/* Efficiency */}
                        <td className="py-4 px-6">
                          <div className="flex items-center space-x-3">
                            <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[100px]">
                              <div
                                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${item.efficiency}%` }}
                                role="progressbar"
                                aria-valuenow={item.efficiency}
                                aria-valuemin={0}
                                aria-valuemax={100}
                                aria-label={`Efficiency: ${item.efficiency}%`}
                              ></div>
                            </div>
                            <span className="text-sm font-medium text-gray-900 min-w-[40px]">
                              {item.efficiency}%
                            </span>
                          </div>
                        </td>
                      </tr>

                      {/* Expanded Row Content */}
                      {item.expanded && (
                        <tr className="bg-gray-50">
                          <td colSpan={5} className="py-6 px-6">
                            {/* Safe/Alt Toggle Section */}
                            <div className="mb-6 flex items-center justify-between">
                              <div className="flex items-center space-x-4">
                                <span className="text-sm font-medium text-gray-700">View:</span>
                                <div className="flex bg-gray-100 rounded-lg p-1">
                                  <button
                                    onClick={() => handleToggleChange(item.id, 'safe')}
                                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                                      getCurrentToggleState(item.id) === 'safe'
                                        ? 'bg-green-500 text-white shadow-sm'
                                        : 'text-gray-600 hover:text-gray-900'
                                    }`}
                                  >
                                    Safe
                                  </button>
                                  <button
                                    onClick={() => handleToggleChange(item.id, 'alt')}
                                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                                      getCurrentToggleState(item.id) === 'alt'
                                        ? 'bg-blue-500 text-white shadow-sm'
                                        : 'text-gray-600 hover:text-gray-900'
                                    }`}
                                  >
                                    Alt
                                  </button>
                                </div>
                              </div>
                              
                              {/* Current Toggle State Indicator */}
                              <div className="text-sm text-gray-600">
                                Showing: <span className="font-medium capitalize">{getCurrentToggleState(item.id)}</span> Recommendations
                              </div>
                            </div>

                            <div className="grid grid-cols-12 gap-6">
                              {/* Left Section - Details */}
                              <div className="col-span-3 space-y-4">
                                <div>
                                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                                    getCurrentToggleState(item.id) === 'safe' 
                                      ? 'bg-green-100 text-green-800' 
                                      : 'bg-blue-100 text-blue-800'
                                  }`}>
                                    {getCurrentToggleState(item.id) === 'safe' ? 'Safe' : 'Alternative'}
                                  </span>
                                </div>
                                
                                <div>
                                  <div className="text-sm text-gray-600 mb-1">Family Type:</div>
                                  <div className="font-medium text-gray-900">{item.familyType}</div>
                                </div>

                                <div>
                                  <div className="text-sm text-gray-600 mb-1">Spend:</div>
                                  <div className="font-medium text-gray-900">${item.currentSpend}</div>
                                </div>

                                <div>
                                  <div className="text-sm text-gray-600 mb-1">Savings:</div>
                                  <div className="font-medium text-gray-900">${item.savings}</div>
                                </div>

                                <div>
                                  <div className="text-sm text-gray-600 mb-1">Uptime:</div>
                                  <div className="font-medium text-gray-900">{item.uptime}%</div>
                                </div>

                                {/* Performance Metrics Section */}
                                <div className="pt-4 border-t border-gray-200">
                                  <div className="text-sm font-medium text-gray-700 mb-3">Performance Metrics:</div>
                                  <div className="space-y-2">
                                    <div className="flex justify-between">
                                      <span className="text-sm text-gray-600">Max CPU:</span>
                                      <span className="text-sm font-medium text-gray-900">{item.maxCpuUsage}%</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-sm text-gray-600">Max Memory:</span>
                                      <span className="text-sm font-medium text-gray-900">{item.maxMemoryUsage}%</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-sm text-gray-600">Max Network:</span>
                                      <span className="text-sm font-medium text-gray-900">{item.maxNetworkThroughput} Mbps</span>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Middle Section - Bar Chart */}
                              <div className="col-span-3">
                                <div className="text-sm text-gray-600 mb-4">Current Vs Proposed Spend</div>
                                <div className="space-y-3">
                                  <div className="flex items-center space-x-3">
                                    <div className="w-16 h-8 bg-red-400 rounded flex items-center justify-center">
                                      <span className="text-white text-xs font-medium">${item.currentSpend}</span>
                                    </div>
                                    <span className="text-sm text-gray-600">Current Spend</span>
                                  </div>
                                  <div className="flex items-center space-x-3">
                                    <div className="w-12 h-8 bg-blue-500 rounded flex items-center justify-center">
                                      <span className="text-white text-xs font-medium">${item.proposedSpend}</span>
                                    </div>
                                    <span className="text-sm text-gray-600">Proposed Spend</span>
                                  </div>
                                </div>
                              </div>

                              {/* Donut Charts Section */}
                              <div className="col-span-3">
                                <div className="text-sm text-gray-600 mb-4">Current Vs Proposed Utilization</div>
                                <div className="flex space-x-6">
                                  <div className="text-center">
                                    <DonutChart percentage={item.currentUtilization} color="#ef4444" />
                                    <div className="text-xs text-gray-600 mt-2">Current Utilization</div>
                                  </div>
                                  <div className="text-center">
                                    <DonutChart percentage={item.proposedUtilization} color="#3b82f6" />
                                    <div className="text-xs text-gray-600 mt-2">Proposed Utilization</div>
                                  </div>
                                </div>
                              </div>

                              {/* Right Section - Controls */}
                              <div className="col-span-3 space-y-4">
                                <div className="space-y-3">
                                  <div className="flex items-center space-x-3">
                                    <input
                                      type="radio"
                                      id={`safe-${item.id}`}
                                      name={`recommendation-${item.id}`}
                                      value="safe"
                                      checked={selectedRecommendations[item.id] === 'safe' || (!selectedRecommendations[item.id] && item.recommendationType === 'safe')}
                                      onChange={(e) => handleRecommendationChange(item.id, e.target.value)}
                                      className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                                    />
                                    <label htmlFor={`safe-${item.id}`} className="text-sm">
                                      <span className="text-blue-600 font-medium">SAFE RECOMMENDATION</span>
                                    </label>
                                  </div>
                                  <div className="ml-7 text-xs text-gray-600">
                                    <div>Uptime per month: 99.99%</div>
                                    <div>Savings per month: ${item.savings}</div>
                                  </div>

                                  <div className="flex items-center space-x-3">
                                    <input
                                      type="radio"
                                      id={`alternative-${item.id}`}
                                      name={`recommendation-${item.id}`}
                                      value="alternative"
                                       checked={selectedRecommendations[item.id] === 'alternative' || (!selectedRecommendations[item.id] && item.recommendationType === 'alternate')}
                                       onChange={(e) => handleRecommendationChange(item.id, e.target.value)}
                                      className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                                    />
                                    <label htmlFor={`alternative-${item.id}`} className="text-sm">
                                      <span className="text-blue-600 font-medium">ALTERNATIVE RECOMMENDATION</span>
                                    </label>
                                  </div>
                                  <div className="ml-7 text-xs text-gray-600">
                                    <div>Uptime per month: 99.99%</div>
                                    <div>Savings per month: ${item.savings}</div>
                                  </div>
                                </div>

                                <div className="flex space-x-3">
                                  <button
                                    onClick={() => handleAccept(item.id)}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                                  >
                                    Accept
                                  </button>
                                  <button
                                    onClick={() => handleReject(item.id)}
                                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300 transition-colors"
                                  >
                                    Reject
                                  </button>
                                </div>

                                <div className="space-y-2">
                                  {/* Custom Dropdown that only closes on trigger click */}
                                  <div className="relative">
                                    <button
                                      onClick={() => handleDropdownToggle(`reason-${item.id}`)}
                                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent text-left flex items-center justify-between"
                                    >
                                      <span>{rejectionReason || 'Choose a reason'}</span>
                                      <ChevronDown className={`w-4 h-4 transition-transform ${
                                        dropdownStates[`reason-${item.id}`] ? 'rotate-180' : ''
                                      }`} />
                                    </button>
                                    
                                    {dropdownStates[`reason-${item.id}`] && (
                                      <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg">
                                        {['cost', 'performance', 'compatibility', 'other'].map((reason) => (
                                          <button
                                            key={reason}
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              setRejectionReason(reason);
                                              // Don't close dropdown here - only closes on trigger click
                                            }}
                                            className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg capitalize"
                                          >
                                            {reason === 'cost' ? 'Cost concerns' : 
                                             reason === 'performance' ? 'Performance requirements' :
                                             reason === 'compatibility' ? 'Compatibility issues' : 'Other'}
                                          </button>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                  
                                  <button
                                    onClick={() => handleSubmit(item.id)}
                                    className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                                  >
                                    Submit
                                  </button>
                                </div>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VMRecommendations;