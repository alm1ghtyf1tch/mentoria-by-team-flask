import React, { useEffect, useMemo, useState } from 'react'
import { getOpportunities, saveOpportunity } from '../utils/storage'
import OpportunityCard from '../shared/OpportunityCard'
import { Opportunity } from '../types'

export default function Opportunities(){
  const [ops, setOps] = useState<Opportunity[]>([])
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [format, setFormat] = useState('All')
  const [deadlineWindow, setDeadlineWindow] = useState('Any')

  useEffect(()=>{
    setOps(getOpportunities())
  },[])

  function toggleSave(id:string){
    saveOpportunity(id)
    setOps(getOpportunities())
  }

  const filtered = useMemo(()=> ops.filter(o=> {
    if(category!=='All' && o.category!==category) return false
    if(format!=='All' && o.format!==format) return false
    if(deadlineWindow==='7' && (new Date(o.deadline).getTime() - Date.now())/(1000*60*60*24) > 7) return false
    if(deadlineWindow==='30' && (new Date(o.deadline).getTime() - Date.now())/(1000*60*60*24) > 30) return false
    if(query && !(`${o.title} ${o.description} ${o.tags.join(' ')}`).toLowerCase().includes(query.toLowerCase())) return false
    return true
  }),[ops,query,category,format,deadlineWindow])

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row items-start gap-4">
        <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search opportunities by title or tag" className="flex-1 border p-2 rounded-md" />
        <div className="flex gap-2">
          <select value={category} onChange={e=>setCategory(e.target.value)} className="border p-2 rounded-md">
            <option>All</option>
            <option>STEM</option>
            <option>Business</option>
            <option>Economics</option>
            <option>Research</option>
            <option>Social Impact</option>
          </select>
          <select value={format} onChange={e=>setFormat(e.target.value)} className="border p-2 rounded-md">
            <option>All</option>
            <option>In-person</option>
            <option>Online</option>
            <option>Hybrid</option>
          </select>
          <select value={deadlineWindow} onChange={e=>setDeadlineWindow(e.target.value)} className="border p-2 rounded-md">
            <option value="Any">Any deadline</option>
            <option value="7">Due within 7 days</option>
            <option value="30">Due within 30 days</option>
          </select>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map(o=> (
          <OpportunityCard key={o.id} opportunity={o} onSave={()=>toggleSave(o.id)} />
        ))}
      </div>
    </div>
  )
}
