import React, { useState, useEffect } from 'react';

const StudentCard = ({ data }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    if (isVisible) {
      console.log('Card visibility toggled: ON');
      const timer = setTimeout(() => setShowContent(true), 100);
      return () => clearTimeout(timer);
    } else {
      console.log('Card visibility toggled: OFF');
      setShowContent(false);
    }
  }, [isVisible]);

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-md mx-auto p-4">
      <button 
        onClick={() => setIsVisible(!isVisible)} 
        className="btn-primary"
      >
        {isVisible ? 'Hide Student Card' : 'Show Student Card'}
      </button>

      {isVisible && (
        <div className={`glass-card p-8 w-full transition-all duration-500 transform ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="flex flex-col items-center text-center gap-6">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-indigo-500/30 shadow-xl">
              <img src={data.avatar} alt={data.name} className="w-full h-full object-cover" />
            </div>
            
            <div className="space-y-4 w-full">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                {data.name}
              </h2>
              
              <div className="grid grid-cols-1 gap-4 text-left mt-6">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Section</p>
                  <p className="text-lg font-medium text-slate-200">{data.section}</p>
                </div>
                
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Subject</p>
                  <p className="text-lg font-medium text-slate-200">{data.subject}</p>
                </div>
                
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Student No.</p>
                  <p className="text-lg font-mono font-medium text-indigo-400">{data.studentNo}</p>
                </div>
              </div>

              <p className="text-slate-400 text-sm italic mt-4">
                "{data.bio}"
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentCard;
