import React, { useState } from 'react'
import './App.css'
        
const App = () => {
  const [theme, setTheme] = useState('light')
  function changeTheme(){
    setTheme(prev=>prev === 'dark'?"light":"dark")
  }
  return (
    <div className={`container ${theme=="dark"?"light-theme":"dark-theme"}`}>
      <button onClick={changeTheme} className={`btn ${theme == "dark" ? "light-btn":"dark-btn"}`}>Switch Theme</button>
    </div>
  )
}

export default App
