import React, { useEffect, useState } from 'react'
import { Opportunity } from '../types'
import { getOpportunityMatch } from '../utils/storage'

export default function OpportunityCard({opportunity, onSave, compact}:{opportunity:Opportunity, onSave?:()=>void, compact?:boolean}){
  const urgency = (new Date(opportunity.deadline).getTime() - Date.now()) / (1000*60*60*24)
  const [savedAnim, setSavedAnim] = useState(false)
  const [match, setMatch] = useState<number | null>(null)

  useEffect(()=>{
    try{ const m = getOpportunityMatch(opportunity.id); setMatch(m) }catch(e){ setMatch(null) }
  },[opportunity.id])

  function handleSave(){
    if(onSave) onSave()
    setSavedAnim(true)
    setTimeout(()=>setSavedAnim(false),600)
  }

  return (
    <div className={`p-4 rounded-lg shadow-sm bg-white ${compact? 'flex items-center justify-between' : ''}`}>
      <div>
        <div className="flex items-center gap-3">
          <div className="font-semibold">{opportunity.title}</div>
          <div className="text-xs px-2 py-1 bg-gray-100 rounded">{opportunity.category}</div>
          <div className={`text-xs px-2 py-1 rounded ${urgency<7? 'bg-red-100 text-red-700':'bg-green-50 text-green-700'}`}>{urgency<7? 'Deadline soon':'Open'}</div>
          {match !== null && (
            <div className="ml-2 text-xs px-2 py-1 bg-indigo-50 text-indigo-700 rounded">Match: {match}%</div>
          )}
        </div>
        {!compact && <div className="mt-2 text-sm text-gray-700">{opportunity.description}</div>}
        <div className="mt-2 text-xs text-gray-600">Format: {opportunity.format} • Requirements: {opportunity.requirements.join(', ')}</div>
        <div className="mt-2 flex gap-2 flex-wrap">
          {opportunity.tags.map(t=> <div key={t} className="text-xs px-2 py-1 bg-indigo-50 text-indigo-700 rounded">{t}</div>)}
        </div>
      </div>

      <div className="mt-3">
        <div className="flex gap-2 items-center">
          <button onClick={handleSave} className={`px-3 py-1 bg-indigo-600 text-white rounded-md transform transition-transform ${savedAnim? 'scale-105' : ''}`}>Save</button>
          <button className="px-3 py-1 border rounded-md">Apply</button>
        </div>
      </div>
    </div>
  )
}
