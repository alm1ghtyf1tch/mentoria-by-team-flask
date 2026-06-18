import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { saveProfile } from '../utils/storage'

const interestsList = ['Programming','Mathematics','Business','Economics','Science','Social Impact','English']
const goalOptions = ['University admissions','Skill development','Scholarships','Research experience']
const opportunityTypes = ['Competitions','Scholarships','Summer School','Hackathons','Internships','Research Programs','Volunteer']

export default function Onboarding(){
  const [grade, setGrade] = useState('10')
  const [interests, setInterests] = useState<string[]>(['Programming'])
  const [goals, setGoals] = useState<string[]>(['University admissions'])
  const [subjects, setSubjects] = useState<string[]>(['Mathematics'])
  const [preferred, setPreferred] = useState<string[]>(['Competitions'])
  const [timezone, setTimezone] = useState(Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC')
  const navigate = useNavigate()

  function toggle(listSetter: (v:any)=>void, arr:string[], val:string){
    if(arr.includes(val)) listSetter(arr.filter(x=>x!==val))
    else listSetter([...arr,val])
  }

  function finish(){
    const profile = {grade, interests, goals, subjects, preferred, timezone, createdAt: Date.now()}
    saveProfile(profile)
    navigate('/dashboard')
  }

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md">
      <h1 className="text-2xl font-semibold">Welcome to Mentoria — Let’s personalize your learning</h1>
      <p className="mt-2 text-gray-600">A few quick questions so Mentoria Compass can recommend the best opportunities and courses for you.</p>

      <div className="mt-4">
        <label className="block text-sm font-medium">Grade</label>
        <select value={grade} onChange={e=>setGrade(e.target.value)} className="mt-1 block w-40 border-gray-200 rounded-md p-2">
          <option value="8">8</option>
          <option value="9">9</option>
          <option value="10">10</option>
          <option value="11">11</option>
        </select>
      </div>

      <div className="mt-4">
        <label className="block text-sm font-medium">Interests</label>
        <div className="mt-2 flex flex-wrap gap-2">
          {interestsList.map(i=> (
            <button key={i} onClick={()=>toggle(setInterests,interests,i)} className={`px-3 py-1 rounded-full border ${interests.includes(i)?'bg-indigo-600 text-white':'bg-white text-gray-700'}`}>
              {i}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <label className="block text-sm font-medium">Goals</label>
        <div className="mt-2 flex flex-wrap gap-2">
          {goalOptions.map(g=> (
            <button key={g} onClick={()=>toggle(setGoals,goals,g)} className={`px-3 py-1 rounded-full border ${goals.includes(g)?'bg-indigo-600 text-white':'bg-white text-gray-700'}`}>
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <label className="block text-sm font-medium">Preferred subjects</label>
        <div className="mt-2 flex flex-wrap gap-2">
          {['Mathematics','Computer Science','Economics','Physics','Biology','English'].map(s=> (
            <button key={s} onClick={()=>toggle(setSubjects,subjects,s)} className={`px-3 py-1 rounded-full border ${subjects.includes(s)?'bg-indigo-600 text-white':'bg-white text-gray-700'}`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <label className="block text-sm font-medium">Preferred opportunity types</label>
        <div className="mt-2 flex flex-wrap gap-2">
          {opportunityTypes.map(o=> (
            <button key={o} onClick={()=>toggle(setPreferred,preferred,o)} className={`px-3 py-1 rounded-full border ${preferred.includes(o)?'bg-indigo-600 text-white':'bg-white text-gray-700'}`}>
              {o}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <label className="block text-sm font-medium">Timezone (optional)</label>
        <input value={timezone} onChange={e=>setTimezone(e.target.value)} className="mt-1 border p-2 rounded-md w-64" />
      </div>

      <div className="mt-6 flex justify-end">
        <button onClick={finish} className="px-4 py-2 bg-indigo-600 text-white rounded-md">Generate My Mentoria Compass</button>
      </div>
    </div>
  )
}
