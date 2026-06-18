import React from 'react'
import { Link } from 'react-router-dom'

export default function Nav({theme, setTheme, lang, setLang}: any){
  return (
    <header className={`shadow-sm ${theme==='dark'? 'bg-gray-800 text-gray-100' : 'bg-white text-gray-900'}`}>
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
        <Link to="/" className="text-xl font-semibold text-indigo-600">Mentoria Hub</Link>
        <nav className="flex items-center gap-3">
          <Link to="/opportunities" className="text-sm hover:text-indigo-600">Opportunities</Link>
          <Link to="/courses" className="text-sm hover:text-indigo-600">Courses</Link>
          <Link to="/dashboard" className="text-sm hover:text-indigo-600">Dashboard</Link>
          <Link to="/admin" className="text-sm hover:text-indigo-600">Admin</Link>
          <Link to="/onboarding" className="ml-4 px-3 py-1 bg-indigo-600 text-white rounded-md text-sm">Get Started</Link>

          <div className="ml-4 flex items-center gap-2">
            <button aria-label="Toggle theme" onClick={()=> setTheme && setTheme(theme==='dark'? 'light': 'dark')} className="px-2 py-1 border rounded">{theme==='dark'? 'Light' : 'Dark'}</button>
            <select value={lang} onChange={e=> setLang && setLang(e.target.value)} className="border rounded p-1 text-sm">
              <option value="en">EN</option>
              <option value="ru">RU</option>
            </select>
          </div>
        </nav>
      </div>
    </header>
  )
}
