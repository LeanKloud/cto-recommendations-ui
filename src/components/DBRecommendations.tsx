import React, { useState } from 'react';
import { ChevronDown, ChevronUp, ArrowUp, ArrowDown } from 'lucide-react';

interface DBRecommendation {
  id: string;
  databaseName: string;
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
  databaseType: 'DTU' | 'vCore' | 'RDS' | 'RDS Cluster';
  // Optional: present when item is part of an RDS Cluster
  clusterName?: string;
}

const DBRecommendations: React.FC = () => {
  const [sortField, setSortField] = useState<'spend' | 'savings' | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [filters, setFilters] = useState({
    department: '',
    database: '',
    cloudProvider: ''
  });
  const [selectedRecommendations, setSelectedRecommendations] = useState<{[key: string]: string}>({});
  const [rejectionReason, setRejectionReason] = useState<string>('');
  // State for Safe/Alt toggle for each recommendation
  const [toggleStates, setToggleStates] = useState<{[key: string]: 'safe' | 'alt'}>({});
  
  // State for dropdown visibility
  const [dropdownStates, setDropdownStates] = useState<{[key: string]: boolean}>({});

  const [recommendations, setRecommendations] = useState<DBRecommendation[]>([
    {
      id: '1',
      databaseName: 'bl-inf-rds-gitlabdb-02',
      currentServer: 'db.t3.small',
      spend: 38.16,
      savings: 7.92,
      savingsPercentage: 20.75,
      efficiency: 84.25,
      familyType: 'db.t4g.small',
      currentSpend: 38.16,
      proposedSpend: 30.24,
      uptime: 99.99,
      currentUtilization: 84.25,
      proposedUtilization: 84.25,
      recommendationType: 'safe',
      databaseType: 'RDS'
    },
    {
      id: '2',
      databaseName: 'bl-ocp-rds-rhsso76db-02',
      currentServer: 'db.t3.medium',
      spend: 76.32,
      savings: 15.84,
      savingsPercentage: 20.75,
      efficiency: 55.38,
      familyType: 'db.t4g.medium',
      currentSpend: 76.32,
      proposedSpend: 60.48,
      uptime: 99.95,
      currentUtilization: 55.38,
      proposedUtilization: 70.15,
      recommendationType: 'alternate',
      databaseType: 'DTU'
    },
    {
      id: '3',
      databaseName: 'bl-ocpprd-rds-rhssodb-01-temp-forhsso76-testing-w',
      currentServer: 'db.t3.medium',
      spend: 58.50,
      savings: 12.14,
      savingsPercentage: 20.75,
      efficiency: 32.31,
      familyType: 'db.t4g.small',
      currentSpend: 58.50,
      proposedSpend: 46.36,
      uptime: 99.90,
      currentUtilization: 32.31,
      proposedUtilization: 48.47,
      recommendationType: 'safe',
      databaseType: 'vCore'
    },
    {
      id: '4',
      databaseName: 'bl-prd-rds-i3system-01',
      currentServer: 'db.m5.large',
      spend: 182.16,
      savings: 121.68,
      savingsPercentage: 66.80,
      efficiency: 46.15,
      familyType: 'db.m6g.large',
      currentSpend: 182.16,
      proposedSpend: 60.48,
      uptime: 99.99,
      currentUtilization: 46.15,
      proposedUtilization: 69.23,
      recommendationType: 'alternate',
      databaseType: 'RDS Cluster',
      clusterName: 'prod-app-cluster'
    },
    {
      id: '5',
      databaseName: 'bl-prd-rds-plvcpersist-01',
      currentServer: 'db.t3.small',
      spend: 35.28,
      savings: 5.04,
      savingsPercentage: 14.29,
      efficiency: 60.72,
      familyType: 'db.t4g.micro',
      currentSpend: 35.28,
      proposedSpend: 30.24,
      uptime: 99.90,
      currentUtilization: 60.72,
      proposedUtilization: 75.90,
      recommendationType: 'safe',
      databaseType: 'RDS'
    },
    {
      id: '6',
      databaseName: 'itrsdb',
      currentServer: 'db.t3.medium',
      spend: 58.50,
      savings: 35.32,
      savingsPercentage: 60.38,
      efficiency: 35.03,
      familyType: 'db.t4g.small',
      currentSpend: 58.50,
      proposedSpend: 23.18,
      uptime: 99.85,
      currentUtilization: 35.03,
      proposedUtilization: 58.38,
      recommendationType: 'alternate',
      databaseType: 'DTU'
    },
    {
      id: '7',
      databaseName: 'ocpprdltrsdb',
      currentServer: 'db.m5.2xlarge',
      spend: 1457.28,
      savings: 1087.92,
      savingsPercentage: 74.65,
      efficiency: 40.54,
      familyType: 'db.m6g.xlarge',
      currentSpend: 1457.28,
      proposedSpend: 369.36,
      uptime: 99.99,
      currentUtilization: 40.54,
      proposedUtilization: 60.81,
      recommendationType: 'safe',
      databaseType: 'vCore'
    },
    {
      id: '8',
      databaseName: 'pprtrsdb',
      currentServer: 'db.m5.large',
      spend: 182.16,
      savings: 121.68,
      savingsPercentage: 66.80,
      efficiency: 44.44,
      familyType: 'db.m6g.medium',
      currentSpend: 182.16,
      proposedSpend: 60.48,
      uptime: 99.99,
      currentUtilization: 44.44,
      proposedUtilization: 66.66,
      recommendationType: 'alternate',
      databaseType: 'RDS Cluster',
      clusterName: 'prod-app-cluster'
    }
  ]);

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
    setFilters(prev => ({ ...prev, [filterType]: value }));
  };

  const applyFilters = () => {
    console.log('Applying filters:', filters);
  };

  // Construct rows: singles and cluster parents
  type DisplayRow =
    | { kind: 'single'; item: DBRecommendation }
    | { kind: 'cluster'; clusterName: string; totalSpend: number; totalSavings: number; avgEfficiency: number; members: DBRecommendation[] };

  const buildDisplayRows = (): DisplayRow[] => {
    const singles: DisplayRow[] = [];
    const clusters = new Map<string, DBRecommendation[]>();

    for (const rec of recommendations) {
      if (rec.databaseType === 'RDS Cluster') {
        const key = rec.clusterName || rec.databaseName;
        const arr = clusters.get(key) || [];
        arr.push(rec);
        clusters.set(key, arr);
      } else {
        singles.push({ kind: 'single', item: rec });
      }
    }

    const clusterRows: DisplayRow[] = Array.from(clusters.entries()).map(([name, members]) => {
      const totalSpend = members.reduce((sum, m) => sum + m.spend, 0);
      const totalSavings = members.reduce((sum, m) => sum + m.savings, 0);
      const avgEfficiency = members.reduce((sum, m) => sum + m.efficiency, 0) / (members.length || 1);
      return { kind: 'cluster', clusterName: name, totalSpend, totalSavings, avgEfficiency, members };
    });

    let rows: DisplayRow[] = [...singles, ...clusterRows];

    // Apply database type filter
    if (filters.database) {
      if (filters.database === 'RDS Cluster') {
        rows = rows.filter(r => r.kind === 'cluster');
      } else {
        rows = rows.filter(r => r.kind === 'single' && r.item.databaseType === filters.database);
      }
    }

    // Apply sorting
    if (sortField) {
      rows.sort((a, b) => {
        const getVal = (row: DisplayRow) => {
          if (row.kind === 'single') return sortField === 'spend' ? row.item.spend : row.item.savings;
          return sortField === 'spend' ? row.totalSpend : row.totalSavings;
        };
        const av = getVal(a);
        const bv = getVal(b);
        return sortDirection === 'desc' ? bv - av : av - bv;
      });
    }

    return rows;
  };

  const displayRows = buildDisplayRows();

  // Check if filtered results are empty for display messages
  const hasResults = displayRows.length > 0;
  const isFiltered = filters.database !== '';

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
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">DB Recommendations</h1>
          <p className="text-gray-600">Optimize your database configurations for better performance and cost savings</p>
        </div>

        {/* Filter Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="text-sm text-gray-600">
              Showing {displayRows.length} of {recommendations.length} recommendations
            </div>
          </div>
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
                  <option value="corporate">Corporate</option>
                  <option value="retailcorp">Retail Corp</option>
                  <option value="admins">Administration/Security</option>
                  <option value="aiml">AI/ML</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>

              {/* Database Filter */}
              <div className="relative">
                <select
                  value={filters.database}
                  onChange={(e) => handleFilterChange('database', e.target.value)}
                  className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent min-w-[160px]"
                  aria-label="Choose Database"
                >
                  <option value="">Choose Database</option>
                  <option value="DTU">DTU</option>
                  <option value="vCore">vCore</option>
                  <option value="RDS">RDS</option>
                  <option value="RDS Cluster">RDS Cluster</option>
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
          {/* Conditional rendering based on filtered results */}
          {!hasResults && isFiltered ? (
            // Empty state message when no results found for specific filter
            <div className="p-12 text-center">
              <div className="text-gray-500 text-lg mb-2">
                No {filters.database} database recommendations available
              </div>
              <div className="text-gray-400 text-sm">
                Try selecting a different database type or clearing the filter to see all available options.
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
                        <span>Database Name</span>
                      </div>
                    </th>
                    <th className="text-left py-4 px-6 font-medium text-gray-900" scope="col">
                      <div className="flex items-center space-x-2">
                        <ArrowUp className="w-4 h-4 text-blue-500" />
                        <span>Current Server</span>
                      </div>
                    </th>
                    <th className="text-left py-4 px-6 font-medium text-gray-900" scope="col">
                      <div className="flex items-center space-x-2">
                        <ArrowUp className="w-4 h-4 text-blue-500" />
                        <span>Database Type</span>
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
                  {displayRows.map((row, index) => (
                    row.kind === 'single' ? (
                    <React.Fragment key={row.item.id}>
                      <tr 
                        className={`hover:bg-gray-50 transition-colors ${
                          index % 2 === 0 ? 'bg-white' : 'bg-gray-25'
                        }`}
                      >
                        {/* Database Name */}
                        <td className="py-4 px-6">
                          <button
                            onClick={() => toggleExpanded(row.item.id)}
                            className="flex items-center space-x-2 text-left hover:text-blue-600 transition-colors"
                            aria-expanded={row.item.expanded}
                            aria-label={`${row.item.expanded ? 'Collapse' : 'Expand'} ${row.item.databaseName} details`}
                          >
                            {row.item.expanded ? (
                              <ChevronUp className="w-4 h-4 text-gray-400" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-gray-400" />
                            )}
                            <span className="font-medium text-gray-900">{row.item.databaseName}</span>
                          </button>
                        </td>

                        {/* Current Server */}
                        <td className="py-4 px-6">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                            {row.item.currentServer}
                          </span>
                        </td>

                        {/* Database Type */}
                        <td className="py-4 px-6">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                            {row.item.databaseType}
                          </span>
                        </td>

                        {/* Spend */}
                        <td className="py-4 px-6">
                          <span className="font-medium text-gray-900">
                            ${row.item.spend}
                          </span>
                        </td>

                        {/* Savings */}
                        <td className="py-4 px-6">
                          <div className="flex items-center space-x-2">
                            <ArrowUp className="w-4 h-4 text-blue-600" />
                            <span className="font-medium text-gray-900">
                              ${row.item.savings}
                            </span>
                            <span className="text-sm text-blue-600 font-medium">
                              {row.item.savingsPercentage}% more savings
                            </span>
                          </div>
                        </td>

                        {/* Efficiency */}
                        <td className="py-4 px-6">
                          <div className="flex items-center space-x-3">
                            <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[100px]">
                              <div
                                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${row.item.efficiency}%` }}
                                role="progressbar"
                                aria-valuenow={row.item.efficiency}
                                aria-valuemin={0}
                                aria-valuemax={100}
                                aria-label={`Efficiency: ${row.item.efficiency}%`}
                              ></div>
                            </div>
                            <span className="text-sm font-medium text-gray-900 min-w-[40px]">
                              {row.item.efficiency}%
                            </span>
                          </div>
                        </td>
                      </tr>

                      {/* Expanded Row Content */}
                      {row.item.expanded && (
                        <tr className="bg-gray-50">
                          <td colSpan={6} className="py-6 px-6">
                            {/* Safe/Alt Toggle Section */}
                            <div className="mb-6 flex items-center justify-between">
                              <div className="flex items-center space-x-4">
                                <span className="text-sm font-medium text-gray-700">View:</span>
                                <div className="flex bg-gray-100 rounded-lg p-1">
                                  <button
                                    onClick={() => handleToggleChange(row.item.id, 'safe')}
                                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                                      getCurrentToggleState(row.item.id) === 'safe'
                                        ? 'bg-green-500 text-white shadow-sm'
                                        : 'text-gray-600 hover:text-gray-900'
                                    }`}
                                  >
                                    Safe
                                  </button>
                                  <button
                                    onClick={() => handleToggleChange(row.item.id, 'alt')}
                                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                                      getCurrentToggleState(row.item.id) === 'alt'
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
                                Showing: <span className="font-medium capitalize">{getCurrentToggleState(row.item.id)}</span> Recommendations
                              </div>
                            </div>
                            <div className="grid grid-cols-12 gap-6">
                              {/* Left Section - Details */}
                              <div className="col-span-3 space-y-4">
                                <div>
                                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                                    getCurrentToggleState(row.item.id) === 'safe' 
                                      ? 'bg-green-100 text-green-800' 
                                      : 'bg-blue-100 text-blue-800'
                                  }`}>
                                    {getCurrentToggleState(row.item.id) === 'safe' ? 'Safe' : 'Alternative'}
                                  </span>
                                </div>
                                
                                <div>
                                  <div className="text-sm text-gray-600 mb-1">Family Type:</div>
                                  <div className="font-medium text-gray-900">{row.item.familyType}</div>
                                </div>

                                <div>
                                  <div className="text-sm text-gray-600 mb-1">Spend:</div>
                                  <div className="font-medium text-gray-900">${row.item.currentSpend}</div>
                                </div>

                                <div>
                                  <div className="text-sm text-gray-600 mb-1">Savings:</div>
                                  <div className="font-medium text-gray-900">${row.item.savings}</div>
                                </div>

                                <div>
                                  <div className="text-sm text-gray-600 mb-1">Uptime:</div>
                                  <div className="font-medium text-gray-900">{row.item.uptime}%</div>
                                </div>
                              </div>

                              {/* Middle Section - Bar Chart */}
                              <div className="col-span-3">
                                <div className="text-sm text-gray-600 mb-4">Current Vs Proposed Spend</div>
                                <div className="space-y-3">
                                  <div className="flex items-center space-x-3">
                                    <div className="w-16 h-8 bg-red-400 rounded flex items-center justify-center">
                                      <span className="text-white text-xs font-medium">${row.item.currentSpend}</span>
                                    </div>
                                    <span className="text-sm text-gray-600">Current Spend</span>
                                  </div>
                                  <div className="flex items-center space-x-3">
                                    <div className="w-12 h-8 bg-blue-500 rounded flex items-center justify-center">
                                      <span className="text-white text-xs font-medium">${row.item.proposedSpend}</span>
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
                                    <DonutChart percentage={row.item.currentUtilization} color="#ef4444" />
                                    <div className="text-xs text-gray-600 mt-2">Current Utilization</div>
                                  </div>
                                  <div className="text-center">
                                    <DonutChart percentage={row.item.proposedUtilization} color="#3b82f6" />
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
                                      id={`safe-${row.item.id}`}
                                      name={`recommendation-${row.item.id}`}
                                      value="safe"
                                      checked={selectedRecommendations[row.item.id] === 'safe' || (!selectedRecommendations[row.item.id] && row.item.recommendationType === 'safe')}
                                      onChange={(e) => handleRecommendationChange(row.item.id, e.target.value)}
                                      className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                                    />
                                    <label htmlFor={`safe-${row.item.id}`} className="text-sm">
                                      <span className="text-blue-600 font-medium">SAFE RECOMMENDATION</span>
                                    </label>
                                  </div>
                                  <div className="ml-7 text-xs text-gray-600">
                                    <div>Uptime per month: 99.99%</div>
                                    <div>Savings per month: ${row.item.savings}</div>
                                  </div>

                                  <div className="flex items-center space-x-3">
                                    <input
                                      type="radio"
                                      id={`alternative-${row.item.id}`}
                                      name={`recommendation-${row.item.id}`}
                                      value="alternative"
                                       checked={selectedRecommendations[row.item.id] === 'alternative' || (!selectedRecommendations[row.item.id] && row.item.recommendationType === 'alternate')}
                                       onChange={(e) => handleRecommendationChange(row.item.id, e.target.value)}
                                      className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                                    />
                                    <label htmlFor={`alternative-${row.item.id}`} className="text-sm">
                                      <span className="text-blue-600 font-medium">ALTERNATIVE RECOMMENDATION</span>
                                    </label>
                                  </div>
                                  <div className="ml-7 text-xs text-gray-600">
                                    <div>Uptime per month: 99.99%</div>
                                    <div>Savings per month: ${row.item.savings}</div>
                                  </div>
                                </div>

                                <div className="flex space-x-3">
                                  <button
                                    onClick={() => handleAccept(row.item.id)}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                                  >
                                    Accept
                                  </button>
                                  <button
                                    onClick={() => handleReject(row.item.id)}
                                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300 transition-colors"
                                  >
                                    Reject
                                  </button>
                                </div>

                                <div className="space-y-2">
                                  {/* Custom Dropdown that only closes on trigger click */}
                                  <div className="relative">
                                    <button
                                      onClick={() => handleDropdownToggle(`reason-${row.item.id}`)}
                                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent text-left flex items-center justify-between"
                                    >
                                      <span>{rejectionReason || 'Choose a reason'}</span>
                                      <ChevronDown className={`w-4 h-4 transition-transform ${
                                        dropdownStates[`reason-${row.item.id}`] ? 'rotate-180' : ''
                                      }`} />
                                    </button>
                                    
                                    {dropdownStates[`reason-${row.item.id}`] && (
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
                                    onClick={() => handleSubmit(row.item.id)}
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
                  ) : (
                    <React.Fragment key={`cluster-${row.clusterName}`}>
                      <tr className={`hover:bg-gray-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-25'}`}>
                        <td className="py-4 px-6">
                          <button
                            onClick={() => setDropdownStates(prev => ({ ...prev, [row.clusterName as string]: !prev[row.clusterName as string] }))}
                            className="flex items-center space-x-2 text-left hover:text-blue-600 transition-colors"
                            aria-expanded={!!dropdownStates[row.clusterName as string]}
                            aria-label={`${dropdownStates[row.clusterName as string] ? 'Collapse' : 'Expand'} ${row.clusterName} cluster details`}
                          >
                            {dropdownStates[row.clusterName as string] ? (
                              <ChevronUp className="w-4 h-4 text-gray-400" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-gray-400" />
                            )}
                            <span className="font-semibold text-gray-900">{row.clusterName}</span>
                          </button>
                        </td>
                        <td className="py-4 px-6">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">Cluster</span>
                        </td>
                        <td className="py-4 px-6">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">RDS Cluster</span>
                        </td>
                        <td className="py-4 px-6">
                          <span className="font-medium text-gray-900">${row.totalSpend.toFixed(2)}</span>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center space-x-2">
                            <ArrowUp className="w-4 h-4 text-blue-600" />
                            <span className="font-medium text-gray-900">${row.totalSavings.toFixed(2)}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center space-x-3">
                            <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[100px]">
                              <div className="bg-blue-600 h-2 rounded-full transition-all duration-300" style={{ width: `${row.avgEfficiency}%` }}></div>
                            </div>
                            <span className="text-sm font-medium text-gray-900 min-w-[40px]">{row.avgEfficiency.toFixed(0)}%</span>
                          </div>
                        </td>
                      </tr>

                      {dropdownStates[row.clusterName as string] && (
                        <tr className="bg-gray-50">
                          <td colSpan={6} className="py-4 px-6">
                            <div className="overflow-x-auto border rounded-lg">
                              <table className="w-full">
                                <thead className="bg-gray-100 border-b border-gray-200">
                                  <tr>
                                    <th className="text-left py-3 px-4 text-gray-900 text-sm font-medium">Database Name</th>
                                    <th className="text-left py-3 px-4 text-gray-900 text-sm font-medium">Current Server</th>
                                    <th className="text-left py-3 px-4 text-gray-900 text-sm font-medium">Spend</th>
                                    <th className="text-left py-3 px-4 text-gray-900 text-sm font-medium">Savings</th>
                                    <th className="text-left py-3 px-4 text-gray-900 text-sm font-medium">Efficiency</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                  {row.members
                                    .slice()
                                    .sort((a, b) => (sortField === 'savings' ? (sortDirection === 'desc' ? b.savings - a.savings : a.savings - b.savings) : (sortDirection === 'desc' ? b.spend - a.spend : a.spend - b.spend)))
                                    .map(member => (
                                      <tr key={member.id} className="bg-white hover:bg-gray-50">
                                        <td className="py-3 px-4 text-sm text-gray-900">{member.databaseName}</td>
                                        <td className="py-3 px-4 text-sm">
                                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">{member.currentServer}</span>
                                        </td>
                                        <td className="py-3 px-4 text-sm text-gray-900">${member.spend}</td>
                                        <td className="py-3 px-4 text-sm text-gray-900">${member.savings}</td>
                                        <td className="py-3 px-4 text-sm text-gray-900">{member.efficiency}%</td>
                                      </tr>
                                    ))}
                                </tbody>
                              </table>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  )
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

export default DBRecommendations;