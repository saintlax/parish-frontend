import { useState, useEffect } from 'react';
/*** this works ok
export const useLiturgy = () => {
  const [season, setSeason] = useState({
    name: 'Ordinary Time',
    colorClass: 'theme-green',
    accent: 'text-liturgy-green',
    bg: 'bg-liturgy-green'
  });

  useEffect(() => {
    // Logic to determine season based on current date
    // (Simplified for this example)
    const month = new Date().getMonth(); // 0-11
    
    if (month === 2 || month === 3) { // March/April roughly
      setSeason({
        name: 'Lent',
        colorClass: 'theme-purple',
        accent: 'text-liturgy-purple',
        bg: 'bg-liturgy-purple'
      });
    } else if (month === 11) { // December
      setSeason({
        name: 'Advent',
        colorClass: 'theme-purple',
        accent: 'text-liturgy-purple',
        bg: 'bg-liturgy-purple'
      });
    }
    // Add more logic for Easter (Gold) or Pentecost (Red)
  }, []);

  return season;
};
***/

export const useLiturgy = () => {
    // Get initial season from localStorage if it exists (for debugging)
    const [debugSeason, setDebugSeason] = useState(localStorage.getItem('parish_debug_season'));
  
    const seasons = {
      'Ordinary Time': { colorClass: 'theme-green', name: 'Ordinary Time' },
      'Lent': { colorClass: 'theme-purple', name: 'Lent' },
      'Advent': { colorClass: 'theme-purple', name: 'Advent' },
      'Easter': { colorClass: 'theme-gold', name: 'Easter' },
      'Pentecost': { colorClass: 'theme-red', name: 'Pentecost' }
    };
  
    const currentSeason = seasons[debugSeason] || seasons['Ordinary Time'];
  
    return { 
      ...currentSeason, 
      setDebugSeason: (name) => {
        localStorage.setItem('parish_debug_season', name);
        window.location.reload(); // Reload to apply CSS variable shift
      }
    };
  };