import { useState, useRef } from 'react';
import VMRecommendations from './components/VMRecommendations';
import DBRecommendations from './components/DBRecommendations';
import StorageUnattachedDisks from './components/StorageUnattachedDisks';
import StorageIdle from './components/StorageIdle';
import StorageSize from './components/StorageSize';
import StorageIOPS from './components/StorageIOPS';
import ApplicationRecommendations from './components/ApplicationRecommendations';
import { 
  BarChart3, 
  Users, 
  AlertTriangle, 
  TrendingUp, 
  FileText, 
  Settings, 
  User,
  Search,
  ChevronDown,
  ChevronRight,
  Filter,
  Menu,
  HardDrive
} from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [recommendationsDropdownOpen, setRecommendationsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [storageDropdownOpen, setStorageDropdownOpen] = useState(false);


  const handleRecommendationsClick = () => {
    setRecommendationsDropdownOpen(!recommendationsDropdownOpen);
    setActiveTab('Recommendations');
  };

  const handleDropdownOptionClick = (option: string) => {
    if (option === 'VM Recommendations') {
      setActiveTab('VM Recommendations');
    } else if (option === 'DB Recommendations') {
      setActiveTab('DB Recommendations');
    } else if (option === 'Application Recommendations') {
      setActiveTab('Application Recommendations');
    }
  };

  const handleStorageClick = () => {
    setStorageDropdownOpen(!storageDropdownOpen);
    setActiveTab('Storage Recommendations');
  };

  const handleStorageOptionClick = (option: string) => {
    if (option === 'Unattached Disks') {
      setActiveTab('Storage - Unattached Disks');
    } else if (option === 'Idle') {
      setActiveTab('Storage - Idle');
    } else if (option === 'Size') {
      setActiveTab('Storage - Size');
    } else if (option === 'IOPS') {
      setActiveTab('Storage - IOPS');
    }
  };

  // Sample data for charts
  const spendsData = [
    { account: 'Cloud Account 1', spending: 4500, startup: 1500, savings: 1000 },
    { account: 'Cloud Account 2', spending: 3800, startup: 1200, savings: 800 },
    { account: 'Cloud Account 3', spending: 4200, startup: 1400, savings: 900 },
    { account: 'Cloud Account 4', spending: 3600, startup: 1100, savings: 700 },
    { account: 'Cloud Account 5', spending: 4000, startup: 1300, savings: 850 },
    { account: 'Cloud Account 6', spending: 3900, startup: 1250, savings: 800 },
    { account: 'Cloud Account 7', spending: 4100, startup: 1350, savings: 900 },
    { account: 'Cloud Account 8', spending: 3700, startup: 1150, savings: 750 },
    { account: 'Cloud Account 9', spending: 4300, startup: 1450, savings: 950 },
    { account: 'Cloud Account 10', spending: 3500, startup: 1050, savings: 650 }
  ];

  const onSpotData = [
    { account: 'Cloud Account 1', onDemand: 4500, spot: 2800, savings: 1200 },
    { account: 'Cloud Account 2', onDemand: 1500, spot: 1200, savings: 0 },
    { account: 'Cloud Account 3', onDemand: 1400, spot: 1100, savings: 0 },
    { account: 'Cloud Account 4', onDemand: 2500, spot: 1800, savings: 700 },
    { account: 'Cloud Account 5', onDemand: 4000, spot: 2600, savings: 900 },
    { account: 'Cloud Account 6', onDemand: 3400, spot: 1600, savings: 800 },
    { account: 'Cloud Account 7', onDemand: 3800, spot: 1800, savings: 600 },
    { account: 'Cloud Account 8', onDemand: 3200, spot: 1600, savings: 400 },
    { account: 'Cloud Account 9', onDemand: 2500, spot: 1800, savings: 700 },
    { account: 'Cloud Account 10', onDemand: 3400, spot: 1600, savings: 800 }
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-sm border-r border-gray-200">
        {/* Logo */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-yellow-400 rounded flex items-center justify-center">
              <span className="text-white font-bold text-sm">C</span>
            </div>
            <span className="font-semibold text-gray-900">Cloud Manager</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1">
          <button
            onClick={() => setActiveTab('Dashboard')}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
              activeTab === 'Dashboard' 
                ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700' 
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <BarChart3 className="w-5 h-5" />
            <span>Dashboard</span>
          </button>

          <button
            onClick={() => setActiveTab('Applications')}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
              activeTab === 'Applications' 
                ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700' 
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Users className="w-5 h-5" />
            <span>Applications</span>
          </button>

          <button
            onClick={() => setActiveTab('Alerts')}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
              activeTab === 'Alerts' 
                ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700' 
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <AlertTriangle className="w-5 h-5" />
            <span>Alerts</span>
          </button>

          {/* Recommendations with Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              onClick={handleRecommendationsClick}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left transition-colors ${
                activeTab === 'Recommendations' || activeTab === 'VM Recommendations' || activeTab === 'DB Recommendations'
                  ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700' 
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center space-x-3">
                <TrendingUp className="w-5 h-5" />
                <span>Recommendations</span>
              </div>
              {recommendationsDropdownOpen ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>

            {/* Dropdown Menu - Recommendations */}
            {recommendationsDropdownOpen && (
              <div className="ml-8 mt-1 space-y-1 border-l-2 border-gray-200 pl-4">
                <button
                  onClick={() => handleDropdownOptionClick('VM Recommendations')}
                  className={`w-full text-left px-3 py-2 text-sm rounded transition-colors ${
                    activeTab === 'VM Recommendations'
                      ? 'bg-blue-50 text-blue-700 font-medium'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  VM Recommendations
                </button>
                <button
                  onClick={() => handleDropdownOptionClick('DB Recommendations')}
                  className={`w-full text-left px-3 py-2 text-sm rounded transition-colors ${
                    activeTab === 'DB Recommendations'
                      ? 'bg-blue-50 text-blue-700 font-medium'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  DB Recommendations
                </button>
                <button
                  onClick={() => handleDropdownOptionClick('Application Recommendations')}
                  className={`w-full text-left px-3 py-2 text-sm rounded transition-colors ${
                    activeTab === 'Application Recommendations'
                      ? 'bg-blue-50 text-blue-700 font-medium'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  Application Recommendations
                </button>
                {/* Storage Recommendations nested dropdown */}
                <div className="mt-1">
                  <button
                    onClick={handleStorageClick}
                    className={`w-full flex items-center justify-between px-3 py-2 text-sm rounded transition-colors ${
                      activeTab === 'Storage Recommendations' || activeTab.startsWith('Storage - ')
                        ? 'bg-blue-50 text-blue-700 font-medium'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <span className="flex items-center space-x-2">
                      <HardDrive className="w-4 h-4" />
                      <span>Storage Recommendations</span>
                    </span>
                    {storageDropdownOpen ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </button>

                  {storageDropdownOpen && (
                    <div className="ml-6 mt-1 space-y-1 border-l-2 border-gray-200 pl-3">
                      <button
                        onClick={() => handleStorageOptionClick('Unattached Disks')}
                        className={`w-full text-left px-3 py-2 text-sm rounded transition-colors ${
                          activeTab === 'Storage - Unattached Disks'
                            ? 'bg-blue-50 text-blue-700 font-medium'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                      >
                        Unattached Disks
                      </button>
                      <button
                        onClick={() => handleStorageOptionClick('Idle')}
                        className={`w-full text-left px-3 py-2 text-sm rounded transition-colors ${
                          activeTab === 'Storage - Idle'
                            ? 'bg-blue-50 text-blue-700 font-medium'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                      >
                        Idle Disks
                      </button>
                      <button
                        onClick={() => handleStorageOptionClick('Size')}
                        className={`w-full text-left px-3 py-2 text-sm rounded transition-colors ${
                          activeTab === 'Storage - Size'
                            ? 'bg-blue-50 text-blue-700 font-medium'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                      >
                        Size Recommendations
                      </button>
                      <button
                        onClick={() => handleStorageOptionClick('IOPS')}
                        className={`w-full text-left px-3 py-2 text-sm rounded transition-colors ${
                          activeTab === 'Storage - IOPS'
                            ? 'bg-blue-50 text-blue-700 font-medium'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                      >
                        IOPS Recommendations
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => setActiveTab('Reports')}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
              activeTab === 'Reports' 
                ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700' 
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <FileText className="w-5 h-5" />
            <span>Reports</span>
          </button>
        </nav>

        {/* Bottom Section */}
        <div className="absolute bottom-0 w-64 p-4 border-t border-gray-200 space-y-1">
          <button
            onClick={() => setActiveTab('Settings')}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
              activeTab === 'Settings' 
                ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700' 
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Settings className="w-5 h-5" />
            <span>Settings</span>
          </button>
          
          <button
            onClick={() => setActiveTab('Profile')}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
              activeTab === 'Profile' 
                ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700' 
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <User className="w-5 h-5" />
            <span>Aran Mehta</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {activeTab === 'Application Recommendations' ? (
          <ApplicationRecommendations />
        ) : activeTab === 'VM Recommendations' ? (
          <VMRecommendations />
        ) : activeTab === 'DB Recommendations' ? (
          <DBRecommendations />
        ) : activeTab === 'Storage Recommendations' ? (
          <StorageUnattachedDisks />
        ) : activeTab === 'Storage - Unattached Disks' ? (
          <StorageUnattachedDisks />
        ) : activeTab === 'Storage - Idle' ? (
          <StorageIdle />
        ) : activeTab === 'Storage - Size' ? (
          <StorageSize />
        ) : activeTab === 'Storage - IOPS' ? (
          <StorageIOPS />
        ) : (
          <>
            {/* Header */}
            <div className="bg-white border-b border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 flex-1">
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search by Cloud account or Application"
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <button className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50">
                    Clear
                  </button>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">AWS</span>
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">2025 Q1</span>
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  </div>
                </div>
              </div>
            </div>

            {/* Dashboard Content */}
            <div className="p-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                  <div className="text-sm text-gray-600 mb-1">Total Cloud Accounts</div>
                  <div className="text-3xl font-bold text-gray-900">30</div>
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">VMs</span>
                      <span className="font-medium">30000</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">DBs</span>
                      <span className="font-medium">3000</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Storage</span>
                      <span className="font-medium">300</span>
                    </div>
                    <div className="flex justify-between text-sm pt-2 border-t border-gray-100">
                      <span className="text-gray-600">Efficiency</span>
                      <span className="font-medium">60%</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                  <div className="text-sm text-gray-600 mb-1">App Instance</div>
                  <div className="text-3xl font-bold text-gray-900">1200</div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                  <div className="text-sm text-gray-600 mb-1">Current spends</div>
                  <div className="flex items-center space-x-2">
                    <div className="text-3xl font-bold text-gray-900">$100</div>
                    <div className="text-sm text-green-600 font-medium">+5%</div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                  <div className="text-sm text-gray-600 mb-1">Current savings</div>
                  <div className="flex items-center space-x-2">
                    <div className="text-3xl font-bold text-gray-900">$10</div>
                    <div className="text-sm text-green-600 font-medium">+3%</div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                  <div className="text-sm text-gray-600 mb-1">Potential savings</div>
                  <div className="flex items-center space-x-2">
                    <div className="text-3xl font-bold text-gray-900">$40</div>
                    <div className="text-sm text-green-600 font-medium">+8%</div>
                  </div>
                </div>
              </div>

              {/* Alerts Section */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-8">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-gray-900">Alerts</h2>
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                      View all
                    </button>
                  </div>
                </div>
                
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg border border-orange-200">
                    <div>
                      <h3 className="font-medium text-gray-900 mb-1">High Cloud Spend, Low Efficiency</h3>
                      <p className="text-sm text-gray-600">
                        Cloud Accounts 4, 5, and 6 are showing elevated spending with low efficiency. Review these accounts to unlock potential cost savings.
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div>
                      <h3 className="font-medium text-gray-900 mb-1">Inefficient Cloud Usage Detected</h3>
                      <p className="text-sm text-gray-600">
                        Accounts 2, 3, and 8 are incurring high costs with minimal output. There's significant room for optimization and savings.
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              </div>

              {/* Spends & Savings Chart */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-8">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-gray-900">Spends & Savings</h2>
                    <Filter className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="grid grid-cols-10 gap-2 mb-4">
                    {spendsData.slice(0, 10).map((item, index) => (
                      <div key={index} className="flex flex-col items-center">
                        <div className="w-full h-32 flex flex-col justify-end mb-2">
                          <div 
                            className="w-full bg-red-300 rounded-t"
                            style={{ height: `${(item.spending / 5000) * 100}%` }}
                          ></div>
                          <div 
                            className="w-full bg-blue-300"
                            style={{ height: `${(item.startup / 5000) * 100}%` }}
                          ></div>
                          <div 
                            className="w-full bg-green-400 rounded-b"
                            style={{ height: `${(item.savings / 5000) * 100}%` }}
                          ></div>
                        </div>
                        <div className="text-xs text-gray-600 text-center">
                          {item.account.replace('Cloud Account ', 'Cloud Account ')}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-center space-x-6 text-sm">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-red-300 rounded"></div>
                      <span className="text-gray-600">Spending</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-blue-300 rounded"></div>
                      <span className="text-gray-600">Startup</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-400 rounded"></div>
                      <span className="text-gray-600">Potential Savings</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* On Spot Savings Chart */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                  <div className="p-6 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-semibold text-gray-900">On Spot savings</h2>
                      <Menu className="w-5 h-5 text-gray-400" />
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex">
                      {/* Chart Area */}
                      <div className="flex-1">
                        {/* Y-axis labels */}
                        <div className="flex items-end h-48 mb-4">
                          <div className="w-12 h-full flex flex-col justify-between text-xs text-gray-500 mr-4">
                            <span>$5000</span>
                            <span>$4000</span>
                            <span>$3000</span>
                            <span>$2000</span>
                            <span>$1000</span>
                            <span>$0</span>
                          </div>
                          
                          {/* Chart bars */}
                          <div className="flex-1 grid grid-cols-10 gap-1 h-full items-end">
                            {onSpotData.map((item, index) => (
                              <div key={index} className="flex flex-col justify-end h-full">
                                <div className="w-full flex flex-col">
                                  <div 
                                    className="w-full bg-green-500"
                                    style={{ height: `${(item.onDemand / 5000) * 192}px` }}
                                  ></div>
                                  <div 
                                    className="w-full bg-cyan-400"
                                    style={{ height: `${(item.spot / 5000) * 192}px` }}
                                  ></div>
                                  <div 
                                    className="w-full bg-red-400"
                                    style={{ height: `${(item.savings / 5000) * 192}px` }}
                                  ></div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        {/* X-axis labels */}
                        <div className="flex ml-16">
                          <div className="flex-1 grid grid-cols-10 gap-1">
                            {onSpotData.map((item, index) => (
                              <div key={index} className="text-xs text-gray-600 text-center">
                                {item.account.replace('Cloud Account ', 'Cloud Account ')}
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        {/* Legend */}
                        <div className="flex items-center justify-center space-x-6 text-sm mt-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            <span className="text-gray-600">On Demand</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 bg-cyan-400 rounded-full"></div>
                            <span className="text-gray-600">Spot</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                            <span className="text-gray-600">Savings on Spot</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Cloud Account 1 Details */}
                      <div className="w-48 ml-6 p-4 bg-gray-50 rounded-lg">
                        <h3 className="font-medium text-gray-900 mb-3">Cloud Account 1</h3>
                        <div className="space-y-2 text-sm">
                          <div className="text-gray-600">On Spot Savings - $500k</div>
                          <div className="text-gray-600">On Spot cost - $700k</div>
                          <div className="text-gray-600">On Demand cost - $ 1200</div>
                          <div className="text-gray-600">Savings - 55%</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Instance breakdown placeholder */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                  <div className="p-6 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-semibold text-gray-900">Instance breakdown</h2>
                      <Filter className="w-5 h-5 text-gray-400" />
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="text-center text-gray-500 py-12">
                      Instance breakdown chart placeholder
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default App;