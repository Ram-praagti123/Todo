import React, { createContext, useState } from 'react'
export const usecontext = createContext();

function Datafetching({ children }) {
  const [formdata, setFormdata] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('Notelist'));
      return Array.isArray(stored) ? stored : [];
    } catch {
      return [];
    }
  });
  const [mode, setmode] = useState('dark');
  const togglemode = () => {
    if (mode === 'dark') {
      setmode('light')
    } else {
      setmode('dark')
    }
  }
  return (
    <>
      <usecontext.Provider value={{formdata, setFormdata, mode, togglemode}}>{children}</usecontext.Provider>
    </>
  )
}

export default Datafetching
