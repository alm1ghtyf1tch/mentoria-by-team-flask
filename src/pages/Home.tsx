import React from 'react'
import { Link } from 'react-router-dom'

function t(en:string, ru:string){ const l = localStorage.getItem('mentoria_lang') || 'en'; return l==='ru'? ru: en }

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto">
      <section className="bg-white rounded-2xl p-8 shadow-md flex flex-col md:flex-row items-center gap-6">
        <div className="flex-1">
          <h1 className="text-3xl font-semibold">{t('Mentoria Hub — Discover opportunities, learn at your pace, plan your path','Mentoria Hub — Откройте возможности, учитесь в своем темпе, стройте путь')}</h1>
          <p className="mt-4 text-gray-700">{t('Centralize competitions, scholarships, summer programs, and asynchronous courses tailored to secondary school students. Replace chaotic chat threads and scattered links with a single personal dashboard powered by Mentoria Compass.','Централизуйте конкурсы, стипендии, летние программы и курсы. Замените запутанные чаты единой панелью с рекомендациями Mentoria Compass.')}</p>
          <div className="mt-6 flex gap-3">
            <Link to="/opportunities" className="px-4 py-2 bg-indigo-600 text-white rounded-md">{t('Discover Opportunities','Найти возможности')}</Link>
            <Link to="/courses" className="px-4 py-2 border border-indigo-600 text-indigo-600 rounded-md">{t('Start Learning','Начать обучение')}</Link>
            <Link to="/dashboard" className="px-4 py-2 bg-gray-100 rounded-md">{t('Open Dashboard','Открыть панель')}</Link>
          </div>
        </div>
        <div className="w-72 h-48 bg-gradient-to-br from-indigo-100 to-white rounded-xl flex items-center justify-center">
          <div className="text-center">
            <div className="text-sm text-gray-500">Mentoria Compass</div>
            <div className="text-2xl font-bold">{t('Find your best next steps','Найдите следующий шаг')}</div>
          </div>
        </div>
      </section>

      <section className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded-lg shadow-sm">
          <h3 className="font-semibold">{t('Why Mentoria Hub','Почему Mentoria Hub')}</h3>
          <p className="mt-2 text-sm text-gray-600">{t('Students often miss deadlines and learn reactively. Mentoria Hub curates opportunities matched to your goals and packages learning into short, trackable courses so progress is always visible.','Студенты часто пропускают дедлайны и учатся реактивно. Mentoria Hub курирует возможности по вашим целям и упаковывает обучение в короткие контролируемые курсы.')}</p>
        </div>
        <div className="p-4 bg-white rounded-lg shadow-sm">
          <h3 className="font-semibold">{t('For Grades 8–11','Для 8–11 классов')}</h3>
          <p className="mt-2 text-sm text-gray-600">{t('Resources and recommendations are tailored by grade level and academic aims — from exploratory electives to university-ready programs and scholarships.','Ресурсы и рекомендации адаптированы по классу и академическим целям — от элективов до программ подготовки к университету.')}</p>
        </div>
        <div className="p-4 bg-white rounded-lg shadow-sm">
          <h3 className="font-semibold">{t('Designed to Scale','Разработано для масштабирования')}</h3>
          <p className="mt-2 text-sm text-gray-600">{t('Scale beyond chat groups: centralized tracking, admin-managed content, and a personalized roadmap keep students moving forward.','Выйдите за рамки чатов: централизованный трекинг, админ-контент и персональный план приводят к результатам.')}</p>
        </div>
      </section>

      <section className="mt-8 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-lg font-semibold">{t('The problem we solve','Проблема, которую мы решаем')}</h2>
        <p className="mt-3 text-gray-700">{t('Telegram groups and live lessons are great for community, but they don’t scale. Important opportunities get buried in chat history and students don’t receive personalized guidance. Mentoria Hub organizes, recommends, and tracks — so every student knows their next action.','Группы в мессенджерах и живые уроки важны, но не масштабируются. Важные возможности теряются, а студенты не получают персональных рекомендаций. Mentoria Hub организует, рекомендует и отслеживает — чтобы каждый знал следующий шаг.')}</p>
      </section>
    </div>
  )
}
