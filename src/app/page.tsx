
export default function Home() {
  return (
    <div className="bg-[#f0f2f5] min-h-screen p-8 flex justify-center items-center font-sans">
      <div className="bg-[#e9eef6] rounded-3xl p-8 max-w-7xl w-full flex flex-col lg:flex-row gap-8">
        {/* Main Content Area */}
        <div className="flex-grow flex flex-col gap-8">
          {/* Main Article Card */}
          <div className="bg-white rounded-3xl p-6 flex flex-col md:flex-row gap-6 items-center">
            {/* Lamp Image SVG */}
            <div className="w-full md:w-2/5 aspect-w-16 aspect-h-9 md:aspect-w-3 md:aspect-h-4 overflow-hidden rounded-2xl flex items-center justify-center bg-gradient-to-br from-gray-200 to-blue-200">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" className="w-4/5 h-4/5">
                
                <rect x="85" y="160" width="30" height="20" fill="#4A5568" rx="3"/>
                
                <rect x="95" y="80" width="10" height="80" fill="#2D3748"/>
                
                <ellipse cx="100" cy="70" rx="25" ry="15" fill="#4A5568"/>
                
                <ellipse cx="100" cy="65" rx="22" ry="12" fill="#E2E8F0"/>
                
                <ellipse cx="100" cy="60" rx="20" ry="10" fill="#FEF3C7" opacity="0.8"/>
                
                <circle cx="100" cy="55" r="8" fill="#FCD34D"/>
                
                <ellipse cx="97" cy="52" rx="3" ry="5" fill="#FFFFFF" opacity="0.6"/>
              </svg>
            </div>
            
            <div className="flex flex-col gap-4 w-full md:w-3/5">
              <h2 className="text-3xl font-bold leading-tight text-gray-800">
                Green plants are going to <br /> Extinct about 500 times faster <br /> than they should, Study finds
              </h2>
              <p className="text-gray-500 text-sm leading-relaxed">
                If you are the sort of person who just can not keep a plant alive, you are not alone according to a new study published June 10 in the journal Nature...
              </p>
              <div className="flex items-center gap-2 mt-2">
                <div className="w-8 h-8 rounded-full bg-gray-300"></div>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-gray-800">Alexander Parkinson</span>
                  <span className="text-xs text-gray-400">Jun 20, 2019</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            <div className="bg-white rounded-3xl p-6 flex flex-col items-center">
              <div className="w-full h-48 rounded-3xl overflow-hidden flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-200">
                
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" className="w-4/5 h-4/5">
                  
                  <ellipse cx="100" cy="140" rx="60" ry="8" fill="#E5E7EB"/>
                  
                  <path d="M60 80 L60 120 Q60 130 70 130 L130 130 Q140 130 140 120 L140 80 Q140 70 130 70 L70 70 Q60 70 60 80 Z" fill="#F3F4F6"/>
                  
                  <path d="M140 90 Q160 90 160 110 Q160 130 140 130" stroke="#D1D5DB" strokeWidth="8" fill="none"/>
                  
                  <ellipse cx="100" cy="85" rx="35" ry="8" fill="#8B4513"/>
                  
                  <path d="M85 60 Q90 50 95 60 Q100 50 105 60 Q110 50 115 60" stroke="#9CA3AF" strokeWidth="2" fill="none" opacity="0.6"/>
                  <path d="M90 55 Q95 45 100 55 Q105 45 110 55" stroke="#9CA3AF" strokeWidth="2" fill="none" opacity="0.4"/>
                </svg>
              </div>
              <div className="mt-4 flex flex-col gap-2 w-full">
                <h3 className="text-xl font-bold text-gray-800">How to make the perfect morning coffee, according to the Science</h3>
                <div className="flex items-center gap-2 mt-2">
                  <div className="w-8 h-8 rounded-full bg-gray-300"></div>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-gray-800">Tara Gibson</span>
                    <span className="text-xs text-gray-400">Jul 13, 2019</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Search and Journalist Cards (Now spans 2 columns on large screens) */}
            <div className="flex flex-col gap-6 col-span-1 md:col-span-2 lg:col-span-2">
              {/* Search Bar */}
              <div className="bg-white rounded-2xl p-6 flex flex-col gap-4 h-48">
                <div className="flex items-center gap-4">
                  <input type="text" placeholder="Search for articles" className="flex-grow p-2 rounded-lg bg-[#e9eef6] focus:outline-none text-gray-500" />
                  <button className="p-3 bg-blue-600 text-white rounded-xl">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 text-sm text-gray-400 mt-2">
                  <span className="bg-[#e9eef6] px-3 py-1 rounded-full text-gray-500">#Politics</span>
                  <span className="bg-[#e9eef6] px-3 py-1 rounded-full text-gray-500">#Science</span>
                  <span className="bg-[#e9eef6] px-3 py-1 rounded-full text-gray-500">#Movies</span>
                  <span className="bg-[#e9eef6] px-3 py-1 rounded-full text-gray-500">#Technology</span>
                </div>
              </div>
              
              <div className="bg-white rounded-3xl p-6 flex flex-col items-center text-center h-80">
                <div className="w-24 h-24 rounded-full overflow-hidden bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">

                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" className="w-20 h-20">
                  
                    <circle cx="100" cy="80" r="35" fill="#F3F4F6"/>
                    
                    <path d="M65 60 Q100 40 135 60 Q130 80 100 75 Q70 80 65 60" fill="#374151"/>

                    <circle cx="85" cy="75" r="4" fill="#1F2937"/>
                    <circle cx="115" cy="75" r="4" fill="#1F2937"/>
                  
                    <ellipse cx="100" cy="85" rx="3" ry="5" fill="#D1D5DB"/>
                    
                    <path d="M90 95 Q100 100 110 95" stroke="#1F2937" strokeWidth="2" fill="none"/>
                    
                    <rect x="70" y="115" width="60" height="50" fill="#4B5563" rx="5"/>
                    
                    <rect x="85" y="110" width="30" height="10" fill="#F3F4F6"/>
                    
                    <rect x="90" y="120" width="20" height="30" fill="#DC2626" rx="2"/>
                    
                    <circle cx="100" cy="135" r="2" fill="#6B7280"/>
                    <circle cx="100" cy="145" r="2" fill="#6B7280"/>
                    <circle cx="100" cy="155" r="2" fill="#6B7280"/>
                  </svg>
                </div>
                <div className="mt-4 flex flex-col">
                  <span className="text-lg font-bold text-gray-800">Alex Morrison</span>
                  <span className="text-sm text-gray-500">Senior Journalist</span>
                </div>
                <div className="flex w-full justify-around mt-4">
                  <div className="flex flex-col items-center">
                    <span className="text-lg font-semibold text-gray-800">34</span>
                    <span className="text-xs text-gray-500">Articles</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-lg font-semibold text-gray-800">980</span>
                    <span className="text-xs text-gray-500">Followers</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-lg font-semibold text-gray-800">8.9</span>
                    <span className="text-xs text-gray-500">Rating</span>
                  </div>
                </div>
                <div className="flex gap-4 mt-6 w-full justify-center">
                  <button className="flex-1 py-2 rounded-xl border border-[#d9e0e8] text-gray-800">Chat</button>
                  <button className="flex-1 py-2 rounded-xl bg-blue-600 text-white">Follow</button>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Sidebar */}
        <div className="flex flex-col gap-6 w-full lg:w-72">
          {/* Navigation */}
          <div className="bg-white rounded-3xl p-6 flex flex-col gap-4">
            <div className="flex items-center gap-3 py-2 px-4 rounded-xl text-gray-500 hover:bg-[#e9eef6] cursor-pointer transition-colors">
              <span className="text-xl">⚪</span>
              <span>Global</span>
            </div>
            <div className="flex items-center gap-3 py-2 px-4 rounded-xl text-gray-500 hover:bg-[#e9eef6] cursor-pointer transition-colors">
              <span className="text-xl">💼</span>
              <span>Business</span>
            </div>
            <div className="flex items-center gap-3 py-2 px-4 rounded-xl text-gray-500 hover:bg-[#e9eef6] cursor-pointer transition-colors">
              <span className="text-xl">▶️</span>
              <span>Entertainment</span>
            </div>
            <div className="flex items-center gap-3 py-2 px-4 rounded-xl bg-blue-100 text-blue-600 font-semibold cursor-pointer">
              <span className="text-xl">⚽</span>
              <span>Sports</span>
            </div>
            <div className="flex items-center gap-3 py-2 px-4 rounded-xl text-gray-500 hover:bg-[#e9eef6] cursor-pointer transition-colors">
              <span className="text-xl">🏥</span>
              <span>Health</span>
            </div>
          </div>
          
          <div className="bg-white rounded-3xl p-6 flex items-center gap-4">
            
            <div className="w-20 h-20 rounded-2xl overflow-hidden flex items-center justify-center bg-gradient-to-br from-gray-200 to-gray-300 flex-shrink-0">
              
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" className="w-4/5 h-4/5">
                
                <rect x="40" y="60" width="120" height="120" fill="#6B7280" rx="2"/>
                
                <rect x="50" y="80" width="15" height="20" fill="#FEF3C7" rx="1"/>
                <rect x="70" y="80" width="15" height="20" fill="#FEF3C7" rx="1"/>
                <rect x="90" y="80" width="15" height="20" fill="#FEF3C7" rx="1"/>
                <rect x="110" y="80" width="15" height="20" fill="#FEF3C7" rx="1"/>
                <rect x="130" y="80" width="15" height="20" fill="#FEF3C7" rx="1"/>
                
                <rect x="50" y="110" width="15" height="20" fill="#FEF3C7" rx="1"/>
                <rect x="70" y="110" width="15" height="20" fill="#FEF3C7" rx="1"/>
                <rect x="90" y="110" width="15" height="20" fill="#FEF3C7" rx="1"/>
                <rect x="110" y="110" width="15" height="20" fill="#FEF3C7" rx="1"/>
                <rect x="130" y="110" width="15" height="20" fill="#FEF3C7" rx="1"/>
                
                <rect x="50" y="140" width="15" height="20" fill="#FEF3C7" rx="1"/>
                <rect x="70" y="140" width="15" height="20" fill="#FEF3C7" rx="1"/>
                <rect x="90" y="140" width="15" height="20" fill="#FEF3C7" rx="1"/>
                <rect x="110" y="140" width="15" height="20" fill="#FEF3C7" rx="1"/>
                <rect x="130" y="140" width="15" height="20" fill="#FEF3C7" rx="1"/>
                
                
                <rect x="85" y="150" width="30" height="30" fill="#4B5563" rx="1"/>
                
                <polygon points="35,60 100,40 165,60" fill="#374151"/>
                
                <line x1="100" y1="40" x2="100" y2="20" stroke="#6B7280" strokeWidth="2"/>
                <circle cx="100" cy="18" r="3" fill="#F59E0B"/>
              </svg>
            </div>
            
            <div className="flex flex-col gap-2 flex-grow">
              <h3 className="text-lg font-bold leading-snug text-gray-800">An Inspiring Short Film</h3>
              <div className="flex items-center gap-1 text-gray-500 text-sm">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                <span>80,989</span>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center gap-4 mt-auto">
            <button className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-gray-500">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-gray-500">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
          
          <div className="bg-white rounded-3xl p-4 flex justify-between items-center text-sm font-semibold">
            <span>Donald Trump</span>
            <div className="flex gap-2 items-center text-gray-500">
              <span>USA</span>
              <span className="bg-[#e9eef6] px-2 py-1 rounded-full text-xs text-gray-500">Politics</span>
              <span className="bg-blue-600 text-white px-2 py-1 rounded-full text-xs">2020</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
