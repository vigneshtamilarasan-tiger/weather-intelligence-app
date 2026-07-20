import React, { useState, useEffect, useMemo } from 'react';

// ==========================================
// WEATHER CUSTOM ICON COMPONENTS (INLINE SVGS)
// ==========================================
const SunnyIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="4" fill="currentColor" fillOpacity="0.2" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
);

const PartlyCloudyIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2v2M4.93 4.93l1.41 1.41M20 12h2M19.07 4.93l-1.41 1.41" />
    <path d="M17.5 19A3.5 3.5 0 0 0 21 15.5c0-2.79-2.54-4.5-5-4.5-.55-.13-1.07-.4-1.5-.78A6.47 6.47 0 0 0 8.5 7a6.5 6.5 0 0 0-6.11 8.71c-.25.26-.39.6-.39.95A3.34 3.34 0 0 0 5.34 20" fill="currentColor" fillOpacity="0.1" />
  </svg>
);

const CloudyIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.5 19A3.5 3.5 0 0 0 21 15.5c0-2.79-2.54-4.5-5-4.5-.55-.13-1.07-.4-1.5-.78A6.47 6.47 0 0 0 8.5 7a6.5 6.5 0 0 0-6.11 8.71c-.25.26-.39.6-.39.95A3.34 3.34 0 0 0 5.34 20" fill="currentColor" fillOpacity="0.2" />
  </svg>
);

const RainyIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 13a4 4 0 0 0-8 0" />
    <path d="M12 2v3m0 12v3M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h3M19 12h3" />
    <path d="M8 18v2M12 19v2M16 18v2" />
  </svg>
);

const SnowyIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2v20M17 5L7 19M5 7l14 14" />
    <circle cx="12" cy="12" r="1" />
  </svg>
);

const ThunderstormIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 16.9A5 5 0 0 0 18 7h-1.26a8 8 0 1 0-11.62 8.58" />
    <path d="m13 11-4 6h6l-4 6" />
  </svg>
);

const FogIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 10h16M4 14h16M7 18h10M9 6h6" />
  </svg>
);

// Helper mapping weather codes to visuals
const getWeatherDetails = (code) => {
  const mapping = {
    0: { label: "Clear Sky", icon: SunnyIcon, colorClass: "text-amber-500", bg: "bg-amber-50" },
    1: { label: "Mainly Clear", icon: PartlyCloudyIcon, colorClass: "text-blue-400", bg: "bg-blue-50" },
    2: { label: "Partly Cloudy", icon: PartlyCloudyIcon, colorClass: "text-blue-400", bg: "bg-blue-50" },
    3: { label: "Overcast", icon: CloudyIcon, colorClass: "text-gray-500", bg: "bg-gray-100" },
    45: { label: "Foggy", icon: FogIcon, colorClass: "text-zinc-400", bg: "bg-zinc-100" },
    48: { label: "Rime Fog", icon: FogIcon, colorClass: "text-zinc-400", bg: "bg-zinc-100" },
    51: { label: "Light Drizzle", icon: RainyIcon, colorClass: "text-sky-400", bg: "bg-sky-50" },
    53: { label: "Moderate Drizzle", icon: RainyIcon, colorClass: "text-sky-500", bg: "bg-sky-50" },
    55: { label: "Dense Drizzle", icon: RainyIcon, colorClass: "text-sky-600", bg: "bg-sky-50" },
    61: { label: "Slight Rain", icon: RainyIcon, colorClass: "text-blue-400", bg: "bg-blue-50" },
    63: { label: "Moderate Rain", icon: RainyIcon, colorClass: "text-blue-500", bg: "bg-blue-50" },
    65: { label: "Heavy Rain", icon: RainyIcon, colorClass: "text-blue-600", bg: "bg-blue-100" },
    71: { label: "Slight Snow", icon: SnowyIcon, colorClass: "text-indigo-300", bg: "bg-indigo-50" },
    73: { label: "Moderate Snow", icon: SnowyIcon, colorClass: "text-indigo-400", bg: "bg-indigo-50" },
    75: { label: "Heavy Snow", icon: SnowyIcon, colorClass: "text-indigo-500", bg: "bg-indigo-50" },
    77: { label: "Snow Grains", icon: SnowyIcon, colorClass: "text-indigo-500", bg: "bg-indigo-50" },
    80: { label: "Rain Showers", icon: RainyIcon, colorClass: "text-blue-400", bg: "bg-blue-50" },
    81: { label: "Heavy Showers", icon: RainyIcon, colorClass: "text-blue-500", bg: "bg-blue-50" },
    85: { label: "Snow Showers", icon: SnowyIcon, colorClass: "text-indigo-300", bg: "bg-indigo-50" },
    95: { label: "Thunderstorm", icon: ThunderstormIcon, colorClass: "text-purple-600", bg: "bg-purple-100" },
  };

  return mapping[code] || { label: "Unrecognized", icon: CloudyIcon, colorClass: "text-gray-400", bg: "bg-gray-50" };
};

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [unit, setUnit] = useState('C'); // 'C' or 'F'
  const [location, setLocation] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [hoveredHour, setHoveredHour] = useState(null);

  // Popular quick-search locations
  const defaultCities = ['New York', 'London', 'Tokyo', 'Sydney'];

  // Fetch forecast data using Lat, Lon
  const getWeatherData = async (lat, lon, locationDetails) => {
    try {
      setLoading(true);
      setError(null);

      const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=temperature_2m,weather_code,relative_humidity_2m,apparent_temperature,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max&timezone=auto`;
      const response = await fetch(forecastUrl);
      
      if (!response.ok) {
        throw new Error("Unable to retrieve details from the forecast server.");
      }

      const data = await response.json();
      setWeatherData(data);
      setLocation(locationDetails);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Resolve City name to Lat/Lon first
  const handleSearch = async (city) => {
    if (!city.trim()) return;
    try {
      setLoading(true);
      setError(null);

      const geocodeUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
      const response = await fetch(geocodeUrl);
      const data = await response.json();

      if (!data.results || data.results.length === 0) {
        throw new Error("City not found. Please double-check spelling.");
      }

      const topResult = data.results[0];
      const details = {
        name: topResult.name,
        region: topResult.admin1 || '',
        country: topResult.country || '',
      };

      await getWeatherData(topResult.latitude, topResult.longitude, details);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Load initial city on mount
  useEffect(() => {
    handleSearch('San Francisco');
  }, []);

  // Temperature conversion helpers
  const formatTemp = (celsius) => {
    if (unit === 'F') {
      return `${Math.round((celsius * 9) / 5 + 32)}°F`;
    }
    return `${Math.round(celsius)}°C`;
  };

  // Convert raw values for dynamic rendering
  const convertRaw = (celsius) => {
    if (unit === 'F') return (celsius * 9) / 5 + 32;
    return celsius;
  };

  // Slices data to identify next 24 hours trend
  const next24HoursData = useMemo(() => {
    if (!weatherData || !weatherData.hourly) return null;
    const now = new Date();
    const currentHourString = new Date(now.setMinutes(0,0,0)).toISOString().slice(0, 13);
    
    let startIndex = weatherData.hourly.time.findIndex(t => t.startsWith(currentHourString));
    if (startIndex === -1) startIndex = 0;

    const end = startIndex + 24;
    return {
      times: weatherData.hourly.time.slice(startIndex, end),
      temps: weatherData.hourly.temperature_2m.slice(startIndex, end),
      codes: weatherData.hourly.weather_code.slice(startIndex, end),
      precip: weatherData.hourly.precipitation_probability.slice(startIndex, end),
      humidity: weatherData.hourly.relative_humidity_2m.slice(startIndex, end)
    };
  }, [weatherData]);

  // SVG Coordinates Computation for Interactive Sparkline Chart
  const chartPath = useMemo(() => {
    if (!next24HoursData) return null;
    const { temps } = next24HoursData;
    const padding = { top: 25, bottom: 25, left: 35, right: 15 };
    const chartW = 600;
    const chartH = 150;

    const minVal = Math.min(...temps) - 1;
    const maxVal = Math.max(...temps) + 1;
    const range = maxVal - minVal || 1;

    const points = temps.map((temp, i) => {
      const x = padding.left + (i / 23) * (chartW - padding.left - padding.right);
      const y = chartH - padding.bottom - ((temp - minVal) / range) * (chartH - padding.top - padding.bottom);
      return { x, y, temp, time: next24HoursData.times[i], index: i };
    });

    // Make paths
    const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
    const fillPath = `${linePath} L ${points[points.length - 1].x} ${chartH - padding.bottom} L ${points[0].x} ${chartH - padding.bottom} Z`;

    return { points, linePath, fillPath, chartW, chartH, padding, minVal, maxVal };
  }, [next24HoursData]);

  // Weather Recommendation Logic (Dynamic Intelligence calculations)
  const weatherIntel = useMemo(() => {
    if (!weatherData) return null;
    const currentTemp = weatherData.current_weather.temperature;
    const currentCode = weatherData.current_weather.weathercode;
    const wind = weatherData.current_weather.windspeed;
    const rainChance = weatherData.daily.precipitation_probability_max[0] || 0;
    const uvIndex = weatherData.daily.uv_index_max[0] || 0;

    // 1. Calculate Activity Suitability Score (0 - 100)
    let score = 100;
    
    // Ideal outdoor temperatures: 18C to 26C
    if (currentTemp > 26) {
      score -= Math.min(40, (currentTemp - 26) * 3);
    } else if (currentTemp < 18) {
      score -= Math.min(55, (18 - currentTemp) * 4);
    }
    
    // Deduct for high rain probabilities
    score -= rainChance * 0.5;

    // Deduct for extreme winds (Over 20 km/h)
    if (wind > 20) score -= Math.min(25, (wind - 20) * 0.8);

    // Deduct for severe codes
    if ([95, 96, 99].includes(currentCode)) score -= 50; // Thunderstorms
    if ([61, 63, 65, 80, 81, 82].includes(currentCode)) score -= 30; // Solid Rain
    if ([71, 73, 75, 85, 86].includes(currentCode)) score -= 25; // Snow fall

    const calculatedScore = Math.max(0, Math.min(100, Math.round(score)));

    // 2. Generate activity analysis
    let planningTips = "";
    let clothingSuggestions = "";
    let warnings = [];

    if (calculatedScore >= 80) {
      planningTips = "Terrific outdoor environment! Ideal for hiking, parks, runs, or structural repairs.";
      clothingSuggestions = "Wear breathable light apparel. Carry light shades.";
    } else if (calculatedScore >= 55) {
      planningTips = "Moderate outdoor status. Running errands or light walking is perfect. Plan for standard microclimatic changes.";
      clothingSuggestions = "Wear a comfortable transition layers. Keep a light windbreaker or sweater handy.";
    } else {
      planningTips = "Sub-optimal conditions. Best to schedule indoor routines, light chores, or stay cozy.";
      clothingSuggestions = "Focus on layered insulation, windproofing, or heavy thermals depending on severity.";
    }

    if (rainChance > 45) {
      warnings.push("☔ Rain threat detected: We strongly suggest bringing an umbrella or active waterproof coat.");
    }
    if (uvIndex >= 6) {
      warnings.push("☀️ Intense solar UV: Sunscreen (SPF 30+), protective headwear, and sunglasses are advised.");
    }
    if (wind > 28) {
      warnings.push("💨 Gusty winds: Fast airflows could interfere with cycle pathing, sports, or loose equipment.");
    }

    return {
      score: calculatedScore,
      tips: planningTips,
      apparel: clothingSuggestions,
      warnings,
    };
  }, [weatherData]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans transition-all duration-300">
      {/* HEADER BAR */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50 px-4 py-4 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
              WI
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
                Weather Intelligence <span className="text-xs bg-indigo-900/80 text-indigo-300 font-normal px-2 py-0.5 rounded-full">v1.1</span>
              </h1>
              <p className="text-xs text-slate-400">Activity planning based on micro-climatic intelligence</p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-80">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search location (e.g. London)"
                onKeyDown={(e) => e.key === 'Enter' && handleSearch(searchQuery)}
                className="w-full bg-slate-800 text-slate-100 border border-slate-700/80 rounded-xl pl-4 pr-10 py-2.5 text-sm focus:outline-none focus:border-indigo-500 transition-all placeholder:text-slate-500"
              />
              <button 
                onClick={() => handleSearch(searchQuery)}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>

            {/* Scale Toggle */}
            <div className="bg-slate-800 p-0.5 rounded-xl border border-slate-700/80 flex">
              <button 
                onClick={() => setUnit('C')}
                className={`px-3 py-2 text-xs font-semibold rounded-lg transition-all ${unit === 'C' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
              >
                °C
              </button>
              <button 
                onClick={() => setUnit('F')}
                className={`px-3 py-2 text-xs font-semibold rounded-lg transition-all ${unit === 'F' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
              >
                °F
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* QUICK SELECT LINKS & NOTIFICATIONS */}
      <div className="max-w-7xl mx-auto w-full px-4 pt-4 flex flex-wrap items-center gap-2 justify-between">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <span className="font-medium text-slate-500">Popular:</span>
          {defaultCities.map((city) => (
            <button
              key={city}
              onClick={() => handleSearch(city)}
              className="bg-slate-800/50 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 px-2.5 py-1 rounded-lg text-slate-300 transition-all"
            >
              {city}
            </button>
          ))}
        </div>
        
        {loading && (
          <span className="flex items-center gap-2 text-xs text-indigo-400 font-medium">
            <span className="h-2 w-2 rounded-full bg-indigo-500 animate-ping"></span>
            Syncing real-time models...
          </span>
        )}
      </div>

      {/* MAIN CONTAINER */}
      <main className="max-w-7xl mx-auto w-full px-4 py-6 flex-1 flex flex-col gap-6">
        {/* Error Notification banner */}
        {error && (
          <div className="p-4 bg-rose-900/30 border border-rose-800/50 text-rose-200 rounded-2xl flex items-start gap-3 shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div>
              <p className="font-bold text-sm">Query Exception</p>
              <p className="text-xs text-rose-300 mt-0.5">{error}</p>
            </div>
          </div>
        )}

        {/* LOADING SHIMMER SKELETON */}
        {loading && !weatherData && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-pulse">
            <div className="lg:col-span-4 h-96 bg-slate-800/40 rounded-3xl" />
            <div className="lg:col-span-8 h-96 bg-slate-800/40 rounded-3xl" />
          </div>
        )}

        {/* WEATHER MODULE */}
        {weatherData && location && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* HERO PANELS (COLSPAN 4) */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              
              {/* CURRENT WEATHER CARD */}
              <div className="bg-slate-800/40 border border-slate-800 rounded-3xl p-6 backdrop-blur-sm shadow-xl flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-5 scale-150 transform rotate-12 transition-transform duration-700 group-hover:rotate-45">
                  {React.createElement(getWeatherDetails(weatherData.current_weather.weathercode).icon, { className: "h-32 w-32" })}
                </div>

                <div>
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-white tracking-tight">{location.name}</h2>
                      <p className="text-xs text-slate-400 mt-0.5">{location.region ? `${location.region}, ` : ''}{location.country}</p>
                    </div>
                    <span className="text-xs font-semibold uppercase px-2.5 py-1 bg-slate-700/50 rounded-full text-slate-300 border border-slate-700/40">
                      Live
                    </span>
                  </div>

                  <div className="my-8 flex items-center gap-4">
                    <div className="p-3 bg-slate-700/30 rounded-2xl border border-slate-700/25">
                      {React.createElement(getWeatherDetails(weatherData.current_weather.weathercode).icon, {
                        className: `h-12 w-12 ${getWeatherDetails(weatherData.current_weather.weathercode).colorClass}`
                      })}
                    </div>
                    <div>
                      <p className="text-4xl font-extrabold text-white leading-none">
                        {formatTemp(weatherData.current_weather.temperature)}
                      </p>
                      <p className="text-sm text-slate-300 mt-1 font-medium">
                        {getWeatherDetails(weatherData.current_weather.weathercode).label}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-700/40">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-slate-500">Wind Direction</span>
                    <span className="text-sm font-semibold text-slate-200">{weatherData.current_weather.winddirection}°</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-slate-500">Wind Velocity</span>
                    <span className="text-sm font-semibold text-slate-200">{weatherData.current_weather.windspeed} km/h</span>
                  </div>
                </div>
              </div>

              {/* OUTDOOR SUITABILITY & RECOMMENDATIONS */}
              {weatherIntel && (
                <div className="bg-slate-800/40 border border-slate-800 rounded-3xl p-6 backdrop-blur-sm shadow-xl">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold tracking-wider text-slate-400 uppercase">Intelligence Index</h3>
                    <span className="text-xs text-slate-500 font-medium">Daily recommendation</span>
                  </div>

                  {/* Circular Score display */}
                  <div className="flex items-center gap-4 mb-5 bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
                    <div className="relative flex items-center justify-center">
                      {/* Circle SVG */}
                      <svg className="w-16 h-16 transform -rotate-90">
                        <circle cx="32" cy="32" r="28" stroke="#1e293b" strokeWidth="4" fill="transparent" />
                        <circle 
                          cx="32" 
                          cy="32" 
                          r="28" 
                          stroke={weatherIntel.score > 75 ? "#10b981" : weatherIntel.score > 45 ? "#f59e0b" : "#ef4444"} 
                          strokeWidth="4" 
                          fill="transparent" 
                          strokeDasharray={175} 
                          strokeDashoffset={175 - (175 * weatherIntel.score) / 100}
                        />
                      </svg>
                      <span className="absolute text-sm font-black text-slate-100">{weatherIntel.score}%</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-200">Outdoor Score</p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {weatherIntel.score > 75 ? "Excellent suitability forecast." : weatherIntel.score > 45 ? "Acceptable suitability forecast." : "Strict caution: Indoor optimal."}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest">Recommended Actions</p>
                      <p className="text-xs text-slate-300 mt-1 leading-relaxed">{weatherIntel.tips}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-teal-400 uppercase tracking-widest">Apparel Strategy</p>
                      <p className="text-xs text-slate-300 mt-1 leading-relaxed">{weatherIntel.apparel}</p>
                    </div>

                    {weatherIntel.warnings.length > 0 && (
                      <div className="pt-3 border-t border-slate-800 space-y-2">
                        {weatherIntel.warnings.map((warn, index) => (
                          <div key={index} className="bg-amber-950/20 border border-amber-900/30 p-2.5 rounded-xl text-xs text-amber-300 flex gap-2">
                            <span className="shrink-0">⚠️</span>
                            <span>{warn}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

            </div>

            {/* CHARTS & DAILY OUTLOOK PANELS (COLSPAN 8) */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              
              {/* INTERACTIVE 24H GRAPH */}
              {next24HoursData && chartPath && (
                <div className="bg-slate-800/40 border border-slate-800 rounded-3xl p-6 backdrop-blur-sm shadow-xl flex flex-col">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                    <div>
                      <h3 className="font-bold text-white text-base">Next 24 Hours Temp Trend</h3>
                      <p className="text-xs text-slate-400 mt-0.5">Hover along the timeline to analyze temperature changes</p>
                    </div>
                    
                    {/* Floating Info Marker */}
                    <div className="h-10 bg-indigo-950/40 border border-indigo-900/30 px-3 py-1.5 rounded-xl flex items-center gap-3 text-xs self-start">
                      {hoveredHour !== null ? (
                        <>
                          <span className="text-slate-400">
                            {new Date(next24HoursData.times[hoveredHour]).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                          </span>
                          <span className="font-extrabold text-indigo-300">
                            {formatTemp(next24HoursData.temps[hoveredHour])}
                          </span>
                          <span className="text-slate-500">|</span>
                          <span className="text-slate-400">Humidity: {next24HoursData.humidity[hoveredHour]}%</span>
                        </>
                      ) : (
                        <span className="text-slate-500 italic">Hover timeline points</span>
                      )}
                    </div>
                  </div>

                  {/* SVG Canvas Chart */}
                  <div className="relative flex-1 mt-4">
                    <svg 
                      viewBox={`0 0 ${chartPath.chartW} ${chartPath.chartH}`} 
                      className="w-full overflow-visible"
                    >
                      <defs>
                        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.25" />
                          <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>

                      {/* Y-axis gridlines */}
                      <line 
                        x1={chartPath.padding.left} 
                        y1={chartPath.padding.top} 
                        x2={chartPath.chartW - chartPath.padding.right} 
                        y2={chartPath.padding.top} 
                        stroke="#334155" 
                        strokeDasharray="4,4" 
                        strokeWidth="1" 
                      />
                      <line 
                        x1={chartPath.padding.left} 
                        y1={chartPath.chartH - chartPath.padding.bottom} 
                        x2={chartPath.chartW - chartPath.padding.right} 
                        y2={chartPath.chartH - chartPath.padding.bottom} 
                        stroke="#334155" 
                        strokeWidth="1" 
                      />

                      {/* X Axis labels */}
                      {chartPath.points.map((p, i) => {
                        if (i % 4 !== 0) return null;
                        const labelDate = new Date(p.time);
                        const labelString = labelDate.toLocaleTimeString('en-US', { hour: 'numeric', hour12: false });
                        return (
                          <text 
                            key={i} 
                            x={p.x} 
                            y={chartPath.chartH - 8} 
                            fill="#64748b" 
                            fontSize="9" 
                            textAnchor="middle"
                            className="font-mono"
                          >
                            {labelString}:00
                          </text>
                        );
                      })}

                      {/* Grid Y extremes */}
                      <text x={10} y={chartPath.padding.top + 4} fill="#64748b" fontSize="9" className="font-mono">
                        {formatTemp(chartPath.maxVal)}
                      </text>
                      <text x={10} y={chartPath.chartH - chartPath.padding.bottom + 4} fill="#64748b" fontSize="9" className="font-mono">
                        {formatTemp(chartPath.minVal)}
                      </text>

                      {/* Dynamic shading under line path */}
                      <path d={chartPath.fillPath} fill="url(#areaGrad)" />

                      {/* Line path */}
                      <path d={chartPath.linePath} fill="none" stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

                      {/* Active hovering vertical marker */}
                      {hoveredHour !== null && (
                        <line 
                          x1={chartPath.points[hoveredHour].x} 
                          y1={chartPath.padding.top} 
                          x2={chartPath.points[hoveredHour].x} 
                          y2={chartPath.chartH - chartPath.padding.bottom} 
                          stroke="#818cf8" 
                          strokeWidth="1.5" 
                          strokeDasharray="2,2" 
                        />
                      )}

                      {/* Circular target plots */}
                      {chartPath.points.map((p, idx) => (
                        <circle 
                          key={idx} 
                          cx={p.x} 
                          cy={p.y} 
                          r={hoveredHour === idx ? 5 : 2} 
                          fill={hoveredHour === idx ? "#818cf8" : "#4f46e5"} 
                          stroke={hoveredHour === idx ? "#ffffff" : "none"}
                          strokeWidth="1.5"
                          className="transition-all duration-100"
                        />
                      ))}

                      {/* Invisible Mouse event rectangles */}
                      {chartPath.points.map((p, idx) => (
                        <rect 
                          key={`hitbox-${idx}`}
                          x={p.x - 10}
                          y={chartPath.padding.top}
                          width={(chartPath.chartW - chartPath.padding.left - chartPath.padding.right) / 23}
                          height={chartPath.chartH - chartPath.padding.top - chartPath.padding.bottom}
                          fill="transparent"
                          className="cursor-pointer"
                          onMouseEnter={() => setHoveredHour(idx)}
                          onMouseLeave={() => setHoveredHour(null)}
                        />
                      ))}
                    </svg>
                  </div>
                </div>
              )}

              {/* 7-DAY OUTLOOK CONTAINER */}
              <div className="bg-slate-800/40 border border-slate-800 rounded-3xl p-6 backdrop-blur-sm shadow-xl">
                <h3 className="font-bold text-white text-base mb-4">7-Day Local Outlook</h3>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                  {weatherData.daily.time.map((dayTime, index) => {
                    const maxTemp = weatherData.daily.temperature_2m_max[index];
                    const minTemp = weatherData.daily.temperature_2m_min[index];
                    const code = weatherData.daily.weather_code[index];
                    const rainPct = weatherData.daily.precipitation_probability_max[index] || 0;
                    
                    const weatherProps = getWeatherDetails(code);
                    const isToday = index === 0;

                    // Parse weekday
                    const dayLabel = new Date(dayTime).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' });

                    return (
                      <div 
                        key={dayTime} 
                        className={`p-3.5 rounded-2xl border transition-all flex flex-col justify-between items-center text-center ${
                          isToday 
                            ? 'bg-indigo-600/25 border-indigo-500/50 shadow-md ring-1 ring-indigo-500/20' 
                            : 'bg-slate-900/60 border-slate-800 hover:border-slate-700/80 hover:bg-slate-850'
                        }`}
                      >
                        <div className="w-full">
                          <p className="text-xs font-bold text-slate-300">{isToday ? "Today" : dayLabel}</p>
                          <div className="my-3.5 flex justify-center">
                            {React.createElement(weatherProps.icon, { className: `h-8 w-8 ${weatherProps.colorClass}` })}
                          </div>
                        </div>

                        <div className="w-full">
                          <p className="text-[10px] text-slate-400 font-medium truncate mb-2" title={weatherProps.label}>
                            {weatherProps.label}
                          </p>
                          
                          <div className="text-xs font-bold flex justify-center gap-1.5 text-slate-200">
                            <span>{formatTemp(maxTemp)}</span>
                            <span className="text-slate-500 font-normal">/</span>
                            <span className="text-slate-400 font-light">{formatTemp(minTemp)}</span>
                          </div>

                          {rainPct > 15 && (
                            <div className="mt-2 text-[9px] text-sky-400 font-mono font-medium flex items-center justify-center gap-0.5">
                              <span>☔</span> {rainPct}%
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="mt-auto border-t border-slate-800 bg-slate-950 py-6 text-center text-xs text-slate-500 px-4">
        <p>© 2026 Weather Intelligence. Powered by Open-Meteo Geocoding & Forecast APIs. No tracking cookies, no keys required.</p>
      </footer>
    </div>
  );
}
