import React, { useState, useEffect } from 'react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { AlertTriangle, Droplet, CloudRain, Wind, Thermometer, Activity, MapPin, Clock, TrendingUp } from 'lucide-react';

const FloodDashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeRegion, setActiveRegion] = useState(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Mock data for flood forecasting
  const forecastData = [
    { time: '00:00', risk: 25, waterLevel: 4.2, rainfall: 12 },
    { time: '04:00', risk: 35, waterLevel: 4.8, rainfall: 18 },
    { time: '08:00', risk: 48, waterLevel: 5.4, rainfall: 25 },
    { time: '12:00', risk: 62, waterLevel: 6.2, rainfall: 34 },
    { time: '16:00', risk: 78, waterLevel: 7.1, rainfall: 42 },
    { time: '20:00', risk: 85, waterLevel: 7.8, rainfall: 38 },
    { time: '24:00', risk: 72, waterLevel: 7.2, rainfall: 28 },
  ];

  const weatherParams = [
    { param: 'Rainfall', value: 85, max: 100 },
    { param: 'Humidity', value: 78, max: 100 },
    { param: 'Wind', value: 45, max: 100 },
    { param: 'Pressure', value: 62, max: 100 },
    { param: 'Soil Moisture', value: 92, max: 100 },
  ];

  const floodZones = [
    { id: 1, name: 'Brahmaputra Basin', risk: 'HIGH', lat: 26.2, lng: 92.9, prob: 85, eta: '8 hrs' },
    { id: 2, name: 'Barak Valley', risk: 'MEDIUM', lat: 24.8, lng: 92.8, prob: 58, eta: '14 hrs' },
    { id: 3, name: 'Dhemaji District', risk: 'HIGH', lat: 27.5, lng: 94.6, prob: 78, eta: '6 hrs' },
    { id: 4, name: 'Jorhat Plains', risk: 'LOW', lat: 26.7, lng: 94.2, prob: 32, eta: '20 hrs' },
    { id: 5, name: 'Kaziranga Area', risk: 'MEDIUM', lat: 26.5, lng: 93.4, prob: 64, eta: '12 hrs' },
  ];

  const getRiskColor = (risk) => {
    if (risk === 'HIGH') return 'from-red-500 to-orange-500';
    if (risk === 'MEDIUM') return 'from-yellow-500 to-amber-500';
    return 'from-green-500 to-emerald-500';
  };

  const getRiskBg = (risk) => {
    if (risk === 'HIGH') return 'bg-red-500/20 border-red-500/50';
    if (risk === 'MEDIUM') return 'bg-yellow-500/20 border-yellow-500/50';
    return 'bg-green-500/20 border-green-500/50';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white p-6 overflow-auto">
      {/* Animated background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className={`mb-8 transition-all duration-1000 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/50">
                <Droplet className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Assam Flood Detection System
                </h1>
                <p className="text-blue-300/80 text-sm mt-1">AI-Powered Early Warning & Forecasting Platform</p>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2 text-blue-300 mb-1">
                <Clock className="w-4 h-4" />
                <span className="text-sm font-mono">{currentTime.toLocaleTimeString()}</span>
              </div>
              <div className="text-xs text-blue-400/60">{currentTime.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
            </div>
          </div>
        </div>

        {/* Alert Banner */}
        <div className={`mb-6 transition-all duration-1000 delay-200 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
          <div className="bg-gradient-to-r from-red-500/20 to-orange-500/20 border border-red-500/50 rounded-2xl p-4 backdrop-blur-xl">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-red-500/30 rounded-xl flex items-center justify-center animate-pulse">
                <AlertTriangle className="w-6 h-6 text-red-400" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-red-300">ACTIVE FLOOD ALERT</h3>
                <p className="text-sm text-red-200/80">High risk detected in Brahmaputra Basin - Expected flooding in 8 hours</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-red-400">85%</div>
                <div className="text-xs text-red-300/60">Probability</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Map Visualization */}
          <div className={`lg:col-span-2 transition-all duration-1000 delay-300 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="bg-slate-900/50 backdrop-blur-xl border border-blue-500/30 rounded-2xl p-6 shadow-2xl h-full">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-400" />
                Flood-Prone Regions Map
              </h2>
              
              <div className="relative h-96 bg-slate-800/50 rounded-xl overflow-hidden border border-blue-500/20">
                {/* Simulated Map */}
                <div className="absolute inset-0">
                  <svg viewBox="0 0 400 300" className="w-full h-full">
                    {/* Background grid */}
                    <defs>
                      <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(59, 130, 246, 0.1)" strokeWidth="0.5"/>
                      </pattern>
                    </defs>
                    <rect width="400" height="300" fill="url(#grid)" />
                    
                    {/* River path (Brahmaputra) */}
                    <path d="M 50 150 Q 150 120, 250 140 T 380 130" 
                          fill="none" 
                          stroke="rgba(59, 130, 246, 0.5)" 
                          strokeWidth="4"
                          className="animate-pulse" />
                    
                    {/* Flood zones */}
                    {floodZones.map((zone, idx) => {
                      const x = (zone.lng - 92) * 40 + 100;
                      const y = (27.5 - zone.lat) * 40 + 50;
                      const color = zone.risk === 'HIGH' ? '#ef4444' : zone.risk === 'MEDIUM' ? '#eab308' : '#22c55e';
                      
                      return (
                        <g key={zone.id} 
                           className="cursor-pointer transition-all hover:scale-110"
                           onClick={() => setActiveRegion(zone)}
                           style={{ animationDelay: `${idx * 200}ms` }}>
                          <circle 
                            cx={x} 
                            cy={y} 
                            r="20" 
                            fill={`${color}30`}
                            stroke={color}
                            strokeWidth="2"
                            className="animate-pulse"
                          />
                          <circle 
                            cx={x} 
                            cy={y} 
                            r="8" 
                            fill={color}
                          />
                          <text 
                            x={x} 
                            y={y - 25} 
                            fill="white" 
                            fontSize="10" 
                            textAnchor="middle"
                            className="font-semibold"
                          >
                            {zone.prob}%
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Legend */}
                <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-md border border-blue-500/30 rounded-lg p-3">
                  <div className="text-xs font-semibold mb-2 text-blue-300">Risk Levels</div>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <span className="text-xs">High (≥70%)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <span className="text-xs">Medium (40-69%)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      <span className="text-xs">Low (&lt;40%)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Region Details */}
              {activeRegion && (
                <div className="mt-4 bg-slate-800/50 border border-blue-500/30 rounded-xl p-4 animate-in fade-in slide-in-from-bottom-2">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-blue-300">{activeRegion.name}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${getRiskColor(activeRegion.risk)}`}>
                      {activeRegion.risk} RISK
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-blue-400/60 text-xs">Flood Probability</div>
                      <div className="text-2xl font-bold text-blue-300">{activeRegion.prob}%</div>
                    </div>
                    <div>
                      <div className="text-blue-400/60 text-xs">Est. Time to Flood</div>
                      <div className="text-2xl font-bold text-orange-400">{activeRegion.eta}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Real-time Metrics */}
          <div className={`transition-all duration-1000 delay-400 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="bg-slate-900/50 backdrop-blur-xl border border-blue-500/30 rounded-2xl p-6 shadow-2xl h-full">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-cyan-400" />
                Real-Time Status
              </h2>
              
              <div className="space-y-4">
                {[
                  { icon: CloudRain, label: 'Rainfall', value: '42', unit: 'mm/hr', color: 'from-blue-500 to-cyan-500', percent: 85 },
                  { icon: Droplet, label: 'Water Level', value: '7.8', unit: 'm', color: 'from-cyan-500 to-blue-500', percent: 78 },
                  { icon: Wind, label: 'Wind Speed', value: '28', unit: 'km/h', color: 'from-emerald-500 to-teal-500', percent: 45 },
                  { icon: Thermometer, label: 'Temperature', value: '26', unit: '°C', color: 'from-orange-500 to-red-500', percent: 62 },
                ].map((metric, idx) => (
                  <div key={idx} className="bg-slate-800/50 rounded-xl p-4 border border-blue-500/20">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <metric.icon className="w-4 h-4 text-blue-400" />
                        <span className="text-sm text-blue-300/80">{metric.label}</span>
                      </div>
                      <div className="text-xl font-bold">
                        {metric.value}<span className="text-xs text-blue-400/60 ml-1">{metric.unit}</span>
                      </div>
                    </div>
                    <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r ${metric.color} transition-all duration-1000 rounded-full`}
                        style={{ width: `${metric.percent}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/50 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-purple-400" />
                  <span className="text-sm font-semibold text-purple-300">AI Model Status</span>
                </div>
                <div className="text-xs text-purple-200/80">
                  LSTM + XGBoost Ensemble Active
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-xs text-green-400">97.8% Accuracy</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Forecast Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Risk Forecast */}
          <div className={`transition-all duration-1000 delay-500 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="bg-slate-900/50 backdrop-blur-xl border border-blue-500/30 rounded-2xl p-6 shadow-2xl">
              <h2 className="text-xl font-bold mb-4">24-Hour Flood Risk Forecast</h2>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={forecastData}>
                  <defs>
                    <linearGradient id="riskGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(59, 130, 246, 0.1)" />
                  <XAxis dataKey="time" stroke="#60a5fa" />
                  <YAxis stroke="#60a5fa" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(15, 23, 42, 0.9)', 
                      border: '1px solid rgba(59, 130, 246, 0.3)',
                      borderRadius: '8px'
                    }} 
                  />
                  <Area type="monotone" dataKey="risk" stroke="#ef4444" fill="url(#riskGradient)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Multi-parameter Forecast */}
          <div className={`transition-all duration-1000 delay-600 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="bg-slate-900/50 backdrop-blur-xl border border-blue-500/30 rounded-2xl p-6 shadow-2xl">
              <h2 className="text-xl font-bold mb-4">Water Level & Rainfall Trends</h2>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={forecastData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(59, 130, 246, 0.1)" />
                  <XAxis dataKey="time" stroke="#60a5fa" />
                  <YAxis stroke="#60a5fa" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(15, 23, 42, 0.9)', 
                      border: '1px solid rgba(59, 130, 246, 0.3)',
                      borderRadius: '8px'
                    }} 
                  />
                  <Line type="monotone" dataKey="waterLevel" stroke="#06b6d4" strokeWidth={2} dot={{ fill: '#06b6d4' }} />
                  <Line type="monotone" dataKey="rainfall" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6' }} />
                </LineChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-cyan-500"></div>
                  <span className="text-xs text-blue-300">Water Level (m)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  <span className="text-xs text-blue-300">Rainfall (mm)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Zone Cards */}
        <div className={`mt-6 transition-all duration-1000 delay-700 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <h2 className="text-xl font-bold mb-4">High-Risk Zones</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {floodZones.map((zone, idx) => (
              <div 
                key={zone.id}
                className={`bg-slate-900/50 backdrop-blur-xl border ${getRiskBg(zone.risk)} rounded-xl p-4 cursor-pointer hover:scale-105 transition-all shadow-lg`}
                onClick={() => setActiveRegion(zone)}
              >
                <div className="flex items-center justify-between mb-2">
                  <MapPin className="w-4 h-4 text-blue-400" />
                  <span className={`text-xs font-bold px-2 py-1 rounded-full bg-gradient-to-r ${getRiskColor(zone.risk)}`}>
                    {zone.risk}
                  </span>
                </div>
                <h3 className="font-bold text-sm mb-2">{zone.name}</h3>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-blue-400/60">Probability:</span>
                    <span className="font-bold">{zone.prob}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-400/60">ETA:</span>
                    <span className="font-bold text-orange-400">{zone.eta}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FloodDashboard;