import { useState, useEffect } from 'react';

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