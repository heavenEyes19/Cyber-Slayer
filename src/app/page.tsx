'use client';
import React, { use, useState } from 'react';
import { Activity, MapPin, DollarSign, Clock, Bell, Shield, TrendingUp, ChevronRight, Menu, X, Phone, Building2, Car, AlertTriangle, Zap, Target } from 'lucide-react';

const I4CCybercrimeFramework = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [userRole, setUserRole] = useState('');
  type Alert = {
    id: string;
    location: string;
    type: string;
    severity: string;
    status: string;
    complaints: number;
    time: string;
  };
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  type Hotspot = {
    id: number;
    city: string;
    fullName: string;
    risk: number;
    type: string;
    x: number;
    y: number;
    complaints: number;
  };

  const [hoveredHotspot, setHoveredHotspot] = useState<Hotspot | null>(null);

  const hotspots: Hotspot[] = [
    { id: 1, city: 'Delhi', fullName: 'Connaught Place, Delhi', risk: 91, type: 'ATM Withdrawals', x: 52, y: 32, complaints: 342 },
    { id: 2, city: 'Mumbai', fullName: 'Andheri East, Mumbai', risk: 87, type: 'Credit Card Fraud', x: 42, y: 58, complaints: 298 },
    { id: 3, city: 'Pune', fullName: 'Kothrud, Pune', risk: 82, type: 'UPI Scam', x: 44, y: 62, complaints: 256 },
    { id: 4, city: 'Lucknow', fullName: 'Hazratganj, Lucknow', risk: 78, type: 'Net Banking Fraud', x: 56, y: 38, complaints: 213 },
    { id: 5, city: 'Kolkata', fullName: 'Salt Lake, Kolkata', risk: 74, type: 'Phishing', x: 68, y: 48, complaints: 187 },
    { id: 6, city: 'Bangalore', fullName: 'Koramangala, Bangalore', risk: 85, type: 'Digital Payment Fraud', x: 48, y: 72, complaints: 276 },
    { id: 7, city: 'Hyderabad', fullName: 'Madhapur, Hyderabad', risk: 79, type: 'Investment Scam', x: 52, y: 66, complaints: 234 },
    { id: 8, city: 'Chennai', fullName: 'T Nagar, Chennai', risk: 76, type: 'Shopping Fraud', x: 54, y: 74, complaints: 198 },
    { id: 9, city: 'Jaipur', fullName: 'MI Road, Jaipur', risk: 71, type: 'Loan Scam', x: 48, y: 38, complaints: 165 },
    { id: 10, city: 'Ahmedabad', fullName: 'CG Road, Ahmedabad', risk: 73, type: 'Crypto Fraud', x: 44, y: 48, complaints: 178 },
  ];

  const alerts = [
    { id: 'A-2564', location: 'Connaught Place, Delhi', type: 'ATM Fraud', severity: 'high', status: 'Active', complaints: 16, time: '7:00-9:30 PM' },
    { id: 'A-2565', location: 'Andheri East, Mumbai', type: 'Credit Card Scam', severity: 'medium', status: 'Active', complaints: 12, time: '6:00-8:00 PM' },
    { id: 'A-2566', location: 'Salt Lake, Kolkata', type: 'Phishing', severity: 'low', status: 'Under Review', complaints: 8, time: '10:00 AM-12:00 PM' },
    { id: 'A-2567', location: 'Koramangala, Bangalore', type: 'Payment Fraud', severity: 'high', status: 'Active', complaints: 14, time: '5:00-7:00 PM' },
    { id: 'A-2568', location: 'Hazratganj, Lucknow', type: 'Net Banking', severity: 'medium', status: 'Active', complaints: 11, time: '8:00-10:00 PM' },
    { id: 'A-2569', location: 'Madhapur, Hyderabad', type: 'Investment Scam', severity: 'high', status: 'Investigating', complaints: 19, time: '2:00-5:00 PM' },
  ];

  const trendData = [
    { date: 'Oct 6', complaints: 6921, phishing: 2104, upi: 1843, atm: 1247, cardFraud: 985, netBanking: 742 },
    { date: 'Oct 7', complaints: 7312, phishing: 2287, upi: 1978, atm: 1298, cardFraud: 1023, netBanking: 726 },
    { date: 'Oct 8', complaints: 7850, phishing: 2456, upi: 2134, atm: 1376, cardFraud: 1098, netBanking: 786 },
    { date: 'Oct 9', complaints: 8001, phishing: 2512, upi: 2187, atm: 1401, cardFraud: 1134, netBanking: 767 },
    { date: 'Oct 10', complaints: 8152, phishing: 2578, upi: 2243, atm: 1423, cardFraud: 1156, netBanking: 752 },
    { date: 'Oct 11', complaints: 8240, phishing: 2601, upi: 2267, atm: 1445, cardFraud: 1176, netBanking: 751 },
    { date: 'Oct 12', complaints: 8237, phishing: 2598, upi: 2265, atm: 1441, cardFraud: 1178, netBanking: 755 },
  ];

  const fraudCategories = [
    { name: 'Phishing', value: 2598, color: 'rgb(239, 68, 68)', percentage: 31.5, trend: '+8.2%' },
    { name: 'UPI Scams', value: 2265, color: 'rgb(251, 146, 60)', percentage: 27.5, trend: '+12.4%' },
    { name: 'ATM Fraud', value: 1441, color: 'rgb(234, 179, 8)', percentage: 17.5, trend: '+5.1%' },
    { name: 'Card Fraud', value: 1178, color: 'rgb(34, 197, 94)', percentage: 14.3, trend: '+3.8%' },
    { name: 'Net Banking', value: 755, color: 'rgb(59, 130, 246)', percentage: 9.2, trend: '-2.3%' },
  ];

  const timeDistribution = [
    { hour: '12 AM', incidents: 234 },
    { hour: '3 AM', incidents: 156 },
    { hour: '6 AM', incidents: 423 },
    { hour: '9 AM', incidents: 876 },
    { hour: '12 PM', incidents: 1234 },
    { hour: '3 PM', incidents: 1456 },
    { hour: '6 PM', incidents: 1823 },
    { hour: '9 PM', incidents: 1567 },
  ];

  const highRiskDistricts = [
    { name: 'Central Delhi', state: 'Delhi', risk: 93, trend: '+12%', complaints: 456 },
    { name: 'Mumbai Suburban', state: 'Maharashtra', risk: 89, trend: '+8%', complaints: 423 },
    { name: 'Bangalore Urban', state: 'Karnataka', risk: 86, trend: '+15%', complaints: 398 },
    { name: 'Pune City', state: 'Maharashtra', risk: 84, trend: '+6%', complaints: 367 },
    { name: 'Hyderabad', state: 'Telangana', risk: 82, trend: '+10%', complaints: 345 },
    { name: 'Chennai', state: 'Tamil Nadu', risk: 80, trend: '+5%', complaints: 312 },
    { name: 'Lucknow', state: 'Uttar Pradesh', risk: 79, trend: '+9%', complaints: 289 },
    { name: 'Kolkata', state: 'West Bengal', risk: 77, trend: '+7%', complaints: 276 },
    { name: 'Jaipur', state: 'Rajasthan', risk: 75, trend: '+4%', complaints: 254 },
    { name: 'Ahmedabad', state: 'Gujarat', risk: 74, trend: '+11%', complaints: 241 },
    { name: 'Surat', state: 'Gujarat', risk: 71, trend: '+3%', complaints: 218 },
    { name: 'Chandigarh', state: 'Punjab', risk: 69, trend: '+8%', complaints: 203 },
  ];

  const maxComplaints = Math.max(...trendData.map(d => d.complaints));

  const NavBar = () => (
    <nav className="bg-slate-900 text-white shadow-lg sticky top-0 z-50 border-b border-slate-800">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <Shield className="w-8 h-8 text-cyan-400" />
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Cyber Slayer</h1>
              <p className="text-xs text-slate-400">Predictive Cybercrime Mitigation</p>
            </div>
          </div>
          
          <div className="hidden md:flex space-x-6">
            <button onClick={() => setCurrentPage('home')} className={`hover:text-cyan-400 transition ${currentPage === 'home' ? 'text-cyan-400' : ''}`}>Home</button>
            <button onClick={() => setCurrentPage('about')} className={`hover:text-cyan-400 transition ${currentPage === 'about' ? 'text-cyan-400' : ''}`}>About</button>
            {userRole && (
              <button onClick={() => setCurrentPage('dashboard')} className={`hover:text-cyan-400 transition ${currentPage === 'dashboard' ? 'text-cyan-400' : ''}`}>Dashboard</button>
            )}
            <button onClick={() => { setCurrentPage('login'); if(userRole) setUserRole(''); }} className="hover:text-cyan-400 transition">
              {userRole ? 'Logout' : 'Login'}
            </button>
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden">
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-4 space-y-2">
            <button onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }} className="block w-full text-left py-2">Home</button>
            <button onClick={() => { setCurrentPage('about'); setMobileMenuOpen(false); }} className="block w-full text-left py-2">About</button>
            {userRole && <button onClick={() => { setCurrentPage('dashboard'); setMobileMenuOpen(false); }} className="block w-full text-left py-2">Dashboard</button>}
          </div>
        )}
      </div>
    </nav>
  );

  const HomePage = () => (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-64 h-64 bg-cyan-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Proactive Prediction.<br />
              <span className="text-cyan-400">Faster Response.</span><br />
              Safer Digital India.
            </h1>
            <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto">
              AI/ML-driven framework predicting likely cyber fraud hotspots and enabling real-time law enforcement action.
            </p>
            <button 
              onClick={() => setCurrentPage('login')}
              className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition transform hover:scale-105 inline-flex items-center space-x-2"
            >
              <span>Get Started</span>
              <ChevronRight />
            </button>
          </div>

          <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-8 mb-12 border border-slate-700">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">Live Threat Map</h3>
            <div className="relative w-full h-96 bg-slate-900/50 rounded-xl overflow-hidden">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <path d="M 45 15 L 50 10 L 55 12 L 60 15 L 65 18 L 68 22 L 70 28 L 72 35 L 72 42 L 70 50 L 68 58 L 65 65 L 60 72 L 55 78 L 50 82 L 48 85 L 46 82 L 42 78 L 38 72 L 35 65 L 33 58 L 32 50 L 33 42 L 35 35 L 38 28 L 40 22 L 43 18 Z" 
                  fill="rgba(71, 85, 105, 0.3)" 
                  stroke="rgba(148, 163, 184, 0.5)" 
                  strokeWidth="0.5"
                />
                
                {hotspots.map((spot) => (
                  <g key={spot.id}>
                    <circle
                      cx={spot.x}
                      cy={spot.y}
                      r={spot.risk / 15}
                      fill={spot.risk > 85 ? 'rgba(239, 68, 68, 0.6)' : spot.risk > 75 ? 'rgba(251, 146, 60, 0.6)' : 'rgba(234, 179, 8, 0.6)'}
                      className="cursor-pointer transition-all hover:scale-150"
                      onMouseEnter={() => setHoveredHotspot(spot)}
                      onMouseLeave={() => setHoveredHotspot(null)}
                    />
                  </g>
                ))}
              </svg>

              {hoveredHotspot && (
                <div className="absolute top-4 left-4 bg-slate-900/95 border border-cyan-500 rounded-lg p-4 text-white shadow-xl">
                  <h4 className="font-bold text-cyan-400 mb-2">{hoveredHotspot.fullName}</h4>
                  <div className="space-y-1 text-sm">
                    <p><span className="text-slate-400">Type:</span> {hoveredHotspot.type}</p>
                    <p><span className="text-slate-400">Risk:</span> <span className="text-red-400 font-bold">{hoveredHotspot.risk}%</span></p>
                    <p><span className="text-slate-400">Complaints:</span> {hoveredHotspot.complaints}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 backdrop-blur border border-cyan-500/30 rounded-xl p-6 hover:scale-105 transition">
              <div className="flex items-center justify-between mb-2">
                <Activity className="w-10 h-10 text-cyan-400" />
                <span className="text-3xl font-bold text-white">8,237</span>
              </div>
              <h3 className="text-slate-300 text-sm">Daily Complaints</h3>
            </div>
            <div className="bg-gradient-to-br from-orange-500/20 to-red-500/20 backdrop-blur border border-orange-500/30 rounded-xl p-6 hover:scale-105 transition">
              <div className="flex items-center justify-between mb-2">
                <MapPin className="w-10 h-10 text-orange-400" />
                <span className="text-3xl font-bold text-white">16</span>
              </div>
              <h3 className="text-slate-300 text-sm">Predicted Hotspots</h3>
            </div>
            <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur border border-green-500/30 rounded-xl p-6 hover:scale-105 transition">
              <div className="flex items-center justify-between mb-2">
                <DollarSign className="w-10 h-10 text-green-400" />
                <span className="text-3xl font-bold text-white">71%</span>
              </div>
              <h3 className="text-slate-300 text-sm">Fund Recovery Success</h3>
            </div>
          </div>
        </div>
      </div>

      <footer className="bg-slate-950 text-slate-400 py-8 border-t border-slate-800">
        <div className="container mx-auto px-4 text-center">
          <p>Developed under Smart India Hackathon 2025 | Team Lumora</p>
        </div>
      </footer>
    </div>
  );

  const LoginPage = () => {
    const [selectedRole, setSelectedRole] = useState('');

    const handleLogin = () => {
      if (selectedRole) {
        setUserRole(selectedRole);
        setCurrentPage('dashboard');
      }
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        </div>

        <div className="bg-slate-800/80 backdrop-blur-xl rounded-2xl shadow-2xl p-8 w-full max-w-md relative z-10 border border-slate-700">
          <div className="text-center mb-8">
            <Shield className="w-16 h-16 text-cyan-400 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-white mb-2">User Login</h2>
            <p className="text-slate-400">Secure Access Portal</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-slate-300 mb-2 text-sm font-medium">Select Role</label>
              <select 
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition"
              >
                <option value="">Choose your role...</option>
                <option value="law_enforcement">Law Enforcement Officer</option>
                <option value="bank">Bank Officer</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-300 mb-2 text-sm font-medium">Username</label>
              <input 
                type="text" 
                placeholder="officer.rsingh@chandigarhpolice.gov.in"
                className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition"
              />
            </div>

            <div>
              <label className="block text-slate-300 mb-2 text-sm font-medium">Password</label>
              <input 
                type="password" 
                className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition"
              />
            </div>

            <div className="flex items-center">
              <input type="checkbox" id="remember" className="w-4 h-4 text-cyan-500 bg-slate-700 border-slate-600 rounded" />
              <label htmlFor="remember" className="ml-2 text-slate-300 text-sm">Remember Me</label>
            </div>

            <button 
              onClick={handleLogin}
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-3 rounded-lg transition transform hover:scale-105"
            >
              LOGIN
            </button>

            <div className="text-center">
              <button className="text-cyan-400 hover:text-cyan-300 text-sm transition">Forgot Password?</button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const AboutPage = () => (
    <div className="min-h-screen bg-slate-900 py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-8 text-center">About Cyber Slayer</h2>
          <div className="bg-slate-800 rounded-xl p-8 border border-slate-700 space-y-6 shadow-2xl">
            <p className="text-slate-300 leading-relaxed">
              The Cyber-Slayer Predictive Cybercrime Mitigation is an advanced AI/ML-driven system designed to predict cyber fraud hotspots and enable proactive law enforcement action across India.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-900/50 rounded-lg p-6 hover:scale-105 transition">
                <h3 className="text-xl font-bold text-cyan-400 mb-3">Mission</h3>
                <p className="text-slate-300">Create a safer digital India through predictive analytics and rapid response mechanisms.</p>
              </div>
              <div className="bg-slate-900/50 rounded-lg p-6 hover:scale-105 transition">
                <h3 className="text-xl font-bold text-cyan-400 mb-3">Vision</h3>
                <p className="text-slate-300">Zero tolerance for cybercrime through proactive prevention and coordinated action.</p>
              </div>
            </div>
            <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-6">
              <h3 className="text-xl font-bold text-white mb-3">Key Features</h3>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-center"><Zap className="w-4 h-4 text-cyan-400 mr-2" /> Real-time predictive analytics</li>
                <li className="flex items-center"><Target className="w-4 h-4 text-cyan-400 mr-2" /> Live threat heatmap with risk scoring</li>
                <li className="flex items-center"><Bell className="w-4 h-4 text-cyan-400 mr-2" /> Automated alert system</li>
                <li className="flex items-center"><TrendingUp className="w-4 h-4 text-cyan-400 mr-2" /> 92.4% model accuracy</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const DashboardPage = () => {
    return (
      <div className="min-h-screen bg-slate-900">
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700 py-8 shadow-lg">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-white mb-2">National Overview</h2>
            <p className="text-slate-400 text-sm flex items-center">
              <Activity className="w-4 h-4 mr-2" />
              Last Updated: 12 Oct 2025, 10:25 AM IST
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {([
              { icon: TrendingUp, value: '8,237', label: 'Total Complaints Today', color: 'blue', badge: '+5.2%' },
              { icon: MapPin, value: '12', label: 'High-Risk Districts', color: 'red', badge: 'Critical' },
              { icon: Bell, value: '47', label: 'Active Alerts', color: 'orange', badge: 'Active' },
              { icon: Clock, value: '2.4 hrs', label: 'Avg Response Time', color: 'green', badge: '-12min' }
            ] as const).map((stat, idx) => {
              type ColorKey = 'blue' | 'red' | 'orange' | 'green';
              const Icon = stat.icon;
              const colors: Record<ColorKey, { bg: string; border: string; icon: string; badge: string }> = {
                blue: { bg: 'from-blue-500/10 to-cyan-500/10', border: 'border-blue-500/30', icon: 'text-blue-400', badge: 'bg-blue-500/20 text-blue-400' },
                red: { bg: 'from-red-500/10 to-orange-500/10', border: 'border-red-500/30', icon: 'text-red-400', badge: 'bg-red-500/20 text-red-400' },
                orange: { bg: 'from-orange-500/10 to-yellow-500/10', border: 'border-orange-500/30', icon: 'text-orange-400', badge: 'bg-orange-500/20 text-orange-400' },
                green: { bg: 'from-green-500/10 to-emerald-500/10', border: 'border-green-500/30', icon: 'text-green-400', badge: 'bg-green-500/20 text-green-400' }
              };
              const colorKey = stat.color as ColorKey;
              return (
                <div key={idx} className={`bg-gradient-to-br ${colors[colorKey].bg} border ${colors[colorKey].border} rounded-xl p-6 hover:scale-105 transition shadow-lg`}>
                  <div className="flex justify-between items-start mb-4">
                    <Icon className={`w-8 h-8 ${colors[colorKey].icon}`} />
                    <span className={`text-xs ${colors[colorKey].badge} px-3 py-1 rounded-full font-semibold`}>{stat.badge}</span>
                  </div>
                  <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                  <p className="text-slate-400 text-sm">{stat.label}</p>
                </div>
              );
            })}
          </div>

          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 mb-8 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-white flex items-center">
                <AlertTriangle className="w-6 h-6 text-red-400 mr-3" />
                High-Risk Districts
              </h3>
              <span className="text-sm text-slate-400 bg-slate-900/50 px-4 py-2 rounded-lg">Showing 12 districts</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {highRiskDistricts.map((district, idx) => (
                <div key={idx} className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 hover:border-red-500/50 transition hover:scale-105 hover:shadow-lg">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="text-white font-bold text-sm">{district.name}</h4>
                      <p className="text-slate-400 text-xs">{district.state}</p>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className={`text-lg font-bold ${district.risk > 85 ? 'text-red-400' : district.risk > 75 ? 'text-orange-400' : 'text-yellow-400'}`}>
                        {district.risk}%
                      </span>
                      <span className="text-xs text-green-400 bg-green-500/10 px-2 py-1 rounded mt-1">{district.trend}</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center text-xs text-slate-500">
                    <span>{district.complaints} complaints</span>
                    <div className="flex space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <div key={i} className={`w-1 h-4 rounded ${i < Math.floor(district.risk / 20) ? 'bg-red-500' : 'bg-slate-700'}`}></div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <div className="lg:col-span-2 bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-2xl">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                <MapPin className="w-6 h-6 text-cyan-400 mr-2" />
                Live Threat Heatmap
              </h3>
              <div className="relative w-full h-96 bg-slate-900/50 rounded-xl overflow-hidden mb-4">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <path d="M 45 15 L 50 10 L 55 12 L 60 15 L 65 18 L 68 22 L 70 28 L 72 35 L 72 42 L 70 50 L 68 58 L 65 65 L 60 72 L 55 78 L 50 82 L 48 85 L 46 82 L 42 78 L 38 72 L 35 65 L 33 58 L 32 50 L 33 42 L 35 35 L 38 28 L 40 22 L 43 18 Z" 
                    fill="rgba(51, 65, 85, 0.5)" 
                    stroke="rgba(148, 163, 184, 0.3)" 
                    strokeWidth="0.5"
                  />
                  
                  {hotspots.map((spot) => (
                    <g key={spot.id}>
                      <circle
                        cx={spot.x}
                        cy={spot.y}
                        r={spot.risk / 12}
                        fill={spot.risk > 85 ? 'rgba(239, 68, 68, 0.7)' : 'rgba(251, 146, 60, 0.7)'}
                        className="cursor-pointer transition-all hover:scale-150"
                        onMouseEnter={() => setHoveredHotspot(spot)}
                        onMouseLeave={() => setHoveredHotspot(null)}
                        onClick={() => setSelectedAlert(alerts[0])}
                      />
                    </g>
                  ))}
                </svg>

                {hoveredHotspot && (
                  <div className="absolute top-4 right-4 bg-slate-900/95 border border-cyan-500 rounded-lg p-4 text-white shadow-xl max-w-xs">
                    <h4 className="font-bold text-cyan-400 mb-2">{hoveredHotspot.fullName}</h4>
                    <div className="space-y-1 text-sm">
                      <p><span className="text-slate-400">Fraud Type:</span> {hoveredHotspot.type}</p>
                      <p><span className="text-slate-400">Risk Score:</span> <span className="text-red-400 font-bold">{hoveredHotspot.risk}%</span></p>
                      <p><span className="text-slate-400">Complaints:</span> {hoveredHotspot.complaints}</p>
                      <p className="text-xs text-slate-500 mt-2">Click to view alert details</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                {hotspots.slice(0, 4).map((spot) => (
                  <div key={spot.id} className="bg-slate-900/50 rounded-lg p-3 border border-slate-700 hover:border-cyan-500 transition cursor-pointer transform hover:scale-105">
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-white font-semibold text-sm">{spot.city}</p>
                      <span className={`text-xs px-2 py-1 rounded ${spot.risk > 85 ? 'bg-red-500/20 text-red-400' : 'bg-orange-500/20 text-orange-400'}`}>
                        {spot.risk}%
                      </span>
                    </div>
                    <p className="text-slate-400 text-xs">{spot.type}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-2xl">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                <Bell className="w-6 h-6 text-orange-400 mr-2" />
                Active Alerts
              </h3>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {alerts.map((alert) => (
                  <div 
                    key={alert.id}
                    onClick={() => setSelectedAlert(alert)}
                    className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 hover:border-cyan-500 transition cursor-pointer transform hover:scale-105"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-cyan-400 font-mono text-sm">{alert.id}</span>
                      <span className={`w-3 h-3 rounded-full ${alert.severity === 'high' ? 'bg-red-500' : alert.severity === 'medium' ? 'bg-orange-500' : 'bg-yellow-500'}`}></span>
                    </div>
                    <p className="text-white font-semibold text-sm mb-1">{alert.type}</p>
                    <p className="text-slate-400 text-xs mb-2">{alert.location}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-500">{alert.complaints} complaints</span>
                      <span className={`text-xs px-2 py-1 rounded ${alert.status === 'Active' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                        {alert.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-2xl mb-8">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <TrendingUp className="w-6 h-6 text-cyan-400 mr-2" />
              Cybercrime Trend Analysis - Past 7 Days
            </h3>
            
            <div className="flex flex-col lg:flex-row gap-6 mb-6">
              <div className="flex-[2]">
                <h4 className="text-sm font-semibold text-slate-300 mb-3">Total Complaints Over Time</h4>
                <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
                  <div className="flex items-end justify-between h-64 gap-2 mb-4">
                    {trendData.map((data, index) => {
                      const height = (data.complaints / maxComplaints) * 100;
                      return (
                        <div key={index} className="flex-1 flex flex-col items-center">
                          <div className="relative w-full flex-1 flex items-end group">
                            <div 
                              className="w-full bg-gradient-to-t from-cyan-500 to-blue-500 rounded-t-lg transition-all hover:from-cyan-400 hover:to-blue-400 cursor-pointer"
                              style={{ height: `${height}%` }}
                            >
                              <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-16 left-1/2 transform -translate-x-1/2 bg-slate-900 border border-cyan-500 text-white text-xs px-3 py-2 rounded whitespace-nowrap z-10">
                                <div className="font-bold text-cyan-400">{data.complaints.toLocaleString()}</div>
                                <div className="text-slate-400 text-xs">Total Complaints</div>
                              </div>
                            </div>
                          </div>
                          <p className="text-slate-400 text-xs mt-2">{data.date}</p>
                        </div>
                      );
                    })}
                  </div>
                  
                  <div className="flex flex-wrap gap-3">
                    <div className="flex-1 min-w-[140px] bg-slate-800/50 rounded-lg p-3 border border-slate-600">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-slate-400 text-xs">Week Total</span>
                        <TrendingUp className="w-3 h-3 text-green-400" />
                      </div>
                      <p className="text-xl font-bold text-white">54,463</p>
                      <p className="text-xs text-green-400">+18.9% from last week</p>
                    </div>
                    
                    <div className="flex-1 min-w-[140px] bg-slate-800/50 rounded-lg p-3 border border-slate-600">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-slate-400 text-xs">Daily Average</span>
                        <Activity className="w-3 h-3 text-cyan-400" />
                      </div>
                      <p className="text-xl font-bold text-white">7,780</p>
                      <p className="text-xs text-slate-400">Per day this week</p>
                    </div>
                    
                    <div className="flex-1 min-w-[140px] bg-slate-800/50 rounded-lg p-3 border border-slate-600">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-slate-400 text-xs">Peak Day</span>
                        <AlertTriangle className="w-3 h-3 text-orange-400" />
                      </div>
                      <p className="text-xl font-bold text-white">Oct 11</p>
                      <p className="text-xs text-orange-400">8,240 complaints</p>
                    </div>
                    
                    <div className="flex-1 min-w-[140px] bg-slate-800/50 rounded-lg p-3 border border-slate-600">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-slate-400 text-xs">Growth Rate</span>
                        <TrendingUp className="w-3 h-3 text-red-400" />
                      </div>
                      <p className="text-xl font-bold text-white">+19.0%</p>
                      <p className="text-xs text-red-400">Week over week</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex-1">
                <h4 className="text-sm font-semibold text-slate-300 mb-3">Fraud Category Breakdown</h4>
                <div className="flex flex-col gap-3">
                  {fraudCategories.map((category, idx) => (
                    <div key={idx} className="bg-slate-900/50 rounded-lg p-3 border border-slate-700 hover:border-cyan-500 transition">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-white text-sm font-semibold">{category.name}</span>
                        <span className={`text-xs px-2 py-1 rounded ${category.trend.startsWith('+') ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
                          {category.trend}
                        </span>
                      </div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-slate-400 text-xs">{category.value.toLocaleString()} cases</span>
                        <span className="text-slate-400 text-xs">{category.percentage}%</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2">
                        <div 
                          className="h-2 rounded-full transition-all"
                          style={{ width: `${category.percentage * 3}%`, backgroundColor: category.color }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-slate-300 mb-3">Stacked Fraud Type Distribution</h4>
                <div className="flex items-end justify-between h-48 gap-2">
                  {trendData.map((data, index) => {
                    const total = data.complaints;
                    const phishingH = (data.phishing / total) * 100;
                    const upiH = (data.upi / total) * 100;
                    const atmH = (data.atm / total) * 100;
                    const cardH = (data.cardFraud / total) * 100;
                    const netH = (data.netBanking / total) * 100;
                    
                    return (
                      <div key={index} className="flex-1 flex flex-col items-center group cursor-pointer">
                        <div className="relative w-full h-40 flex flex-col justify-end">
                          <div style={{ height: `${phishingH}%` }} className="w-full bg-red-500 transition-all hover:bg-red-400" title="Phishing"></div>
                          <div style={{ height: `${upiH}%` }} className="w-full bg-orange-500 transition-all hover:bg-orange-400" title="UPI Scams"></div>
                          <div style={{ height: `${atmH}%` }} className="w-full bg-yellow-500 transition-all hover:bg-yellow-400" title="ATM Fraud"></div>
                          <div style={{ height: `${cardH}%` }} className="w-full bg-green-500 transition-all hover:bg-green-400" title="Card Fraud"></div>
                          <div style={{ height: `${netH}%` }} className="w-full bg-blue-500 rounded-t transition-all hover:bg-blue-400" title="Net Banking"></div>
                        </div>
                        <p className="text-slate-400 text-xs mt-2">{data.date}</p>
                      </div>
                    );
                  })}
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  {fraudCategories.map((cat, idx) => (
                    <div key={idx} className="flex items-center space-x-1">
                      <div className="w-3 h-3 rounded" style={{ backgroundColor: cat.color }}></div>
                      <span className="text-xs text-slate-400">{cat.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex-1">
                <h4 className="text-sm font-semibold text-slate-300 mb-3">Peak Activity Hours (Today)</h4>
                <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
                  <div className="flex items-end justify-between h-48 gap-2 mb-4">
                    {timeDistribution.map((time, index) => {
                      const maxIncidents = Math.max(...timeDistribution.map(t => t.incidents));
                      const height = (time.incidents / maxIncidents) * 100;
                      const isPeak = time.incidents > 1500;
                      
                      return (
                        <div key={index} className="flex-1 flex flex-col items-center">
                          <div className="relative w-full flex-1 flex items-end group">
                            <div 
                              className={`w-full rounded-t-lg transition-all cursor-pointer ${isPeak ? 'bg-gradient-to-t from-red-500 to-orange-500 hover:from-red-400 hover:to-orange-400' : 'bg-gradient-to-t from-slate-600 to-slate-500 hover:from-slate-500 hover:to-slate-400'}`}
                              style={{ height: `${height}%` }}
                            >
                              <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-12 left-1/2 transform -translate-x-1/2 bg-slate-900 border border-cyan-500 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-10">
                                {time.incidents} incidents
                              </div>
                            </div>
                          </div>
                          <p className="text-slate-400 text-xs mt-2">{time.hour}</p>
                        </div>
                      );
                    })}
                  </div>
                  
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between bg-slate-800/50 rounded-lg p-3 border border-slate-600">
                      <div>
                        <p className="text-xs text-slate-400">Peak Hours</p>
                        <p className="text-white font-semibold">6 PM - 9 PM</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-slate-400">Peak Incidents</p>
                        <p className="text-red-400 font-semibold">1,823</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between bg-slate-800/50 rounded-lg p-3 border border-slate-600">
                      <div>
                        <p className="text-xs text-slate-400">Low Hours</p>
                        <p className="text-white font-semibold">3 AM - 6 AM</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-slate-400">Min Incidents</p>
                        <p className="text-green-400 font-semibold">156</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between bg-slate-800/50 rounded-lg p-3 border border-slate-600">
                      <div>
                        <p className="text-xs text-slate-400">Total Today</p>
                        <p className="text-white font-semibold">8,237 Cases</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-slate-400">Avg/Hour</p>
                        <p className="text-cyan-400 font-semibold">1,030</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4 mt-6">
              <div className="flex-1 bg-gradient-to-br from-red-500/10 to-orange-500/10 border border-red-500/30 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <AlertTriangle className="w-6 h-6 text-red-400" />
                  <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded">+12.4%</span>
                </div>
                <p className="text-2xl font-bold text-white">2,265</p>
                <p className="text-sm text-slate-400">UPI Scams (Highest Growth)</p>
              </div>
              
              <div className="flex-1 bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <TrendingUp className="w-6 h-6 text-green-400" />
                  <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">-2.3%</span>
                </div>
                <p className="text-2xl font-bold text-white">755</p>
                <p className="text-sm text-slate-400">Net Banking (Decreasing)</p>
              </div>
              
              <div className="flex-1 bg-gradient-to-br from-orange-500/10 to-yellow-500/10 border border-orange-500/30 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <Activity className="w-6 h-6 text-orange-400" />
                  <span className="text-xs bg-orange-500/20 text-orange-400 px-2 py-1 rounded">Peak</span>
                </div>
                <p className="text-2xl font-bold text-white">6-9 PM</p>
                <p className="text-sm text-slate-400">High Activity Window</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      <NavBar />
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'login' && <LoginPage />}
      {currentPage === 'about' && <AboutPage />}
      {currentPage === 'dashboard' && userRole && <DashboardPage />}
      {selectedAlert && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="bg-slate-800 rounded-xl p-6 max-w-2xl w-full border border-slate-700 shadow-2xl">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-2xl font-bold text-white">Alert {selectedAlert.id}</h3>
                <p className="text-slate-400">{selectedAlert.location}</p>
              </div>
              <button onClick={() => setSelectedAlert(null)} className="text-slate-400 hover:text-white transition transform hover:scale-110">
                <X />
              </button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-900/50 rounded-lg p-3">
                  <p className="text-slate-400 text-sm">Type</p>
                  <p className="text-white font-semibold">{selectedAlert.type}</p>
                </div>
                <div className="bg-slate-900/50 rounded-lg p-3">
                  <p className="text-slate-400 text-sm">Complaints</p>
                  <p className="text-white font-semibold">{selectedAlert.complaints}</p>
                </div>
                <div className="bg-slate-900/50 rounded-lg p-3">
                  <p className="text-slate-400 text-sm">Status</p>
                  <p className="text-green-400 font-semibold">{selectedAlert.status}</p>
                </div>
                <div className="bg-slate-900/50 rounded-lg p-3">
                  <p className="text-slate-400 text-sm">Time Window</p>
                  <p className="text-white font-semibold">{selectedAlert.time}</p>
                </div>
              </div>
              <div className="space-y-2">
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg flex items-center justify-center space-x-2 transition transform hover:scale-105">
                  <Phone className="w-5 h-5" />
                  <span>Notify Police</span>
                </button>
                <button className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg flex items-center justify-center space-x-2 transition transform hover:scale-105">
                  <Building2 className="w-5 h-5" />
                  <span>Alert Bank</span>
                </button>
                <button className="w-full bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-lg flex items-center justify-center space-x-2 transition transform hover:scale-105">
                  <Car className="w-5 h-5" />
                  <span>Deploy Unit</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default I4CCybercrimeFramework;