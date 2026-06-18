import React, { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Onboarding from './pages/Onboarding'
import Opportunities from './pages/Opportunities'
import Courses from './pages/Courses'
import Dashboard from './pages/Dashboard'
import Admin from './pages/Admin'
import Nav from './components/Nav'
import CourseDetail from './pages/CourseDetail'
import Calendar from './pages/Calendar'

export default function App() {
  const [theme, setTheme] = useState<'light'|'dark'>('light')
  const [lang, setLang] = useState<'en'|'ru'>('en')

  useEffect(()=>{
    const t = localStorage.getItem('mentoria_theme') as 'light'|'dark' | null
    const l = localStorage.getItem('mentoria_lang') as 'en'|'ru' | null
    if(t) setTheme(t)
    if(l) setLang(l)
  },[])

  useEffect(()=>{
    localStorage.setItem('mentoria_theme', theme)
    if(theme==='dark') document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
  },[theme])

  useEffect(()=>{ localStorage.setItem('mentoria_lang', lang) },[lang])

  return (
    <div className={`min-h-screen ${theme==='dark'? 'bg-gray-900 text-gray-100':'bg-gray-50 text-gray-900'}`}>
      <Nav theme={theme} setTheme={setTheme} lang={lang} setLang={setLang} />
      <main className="p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/opportunities" element={<Opportunities />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetail />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/calendar" element={<Calendar />} />
        </Routes>
      </main>
    </div>
  )
}
