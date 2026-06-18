import React, { useEffect, useState } from 'react'
import { getOpportunities, addOpportunity, updateOpportunity, deleteOpportunity, getCourses, addCourse, updateCourse } from '../utils/storage'

export default function Admin(){
  const [ops, setOps] = useState<any[]>([])
  const [courses, setCourses] = useState<any[]>([])
  const [title, setTitle] = useState('')
  const [editingOpId, setEditingOpId] = useState<string | null>(null)
  const [editForm, setEditForm] = useState<any>({})

  useEffect(()=>{ setOps(getOpportunities()); setCourses(getCourses()) },[])

  function refresh(){ setOps(getOpportunities()); setCourses(getCourses()) }

  function handleAddOp(){
    if(!title) return
    addOpportunity({title, id: 'op_'+Date.now(), category:'STEM', format:'Online', deadline: new Date(Date.now()+1000*60*60*24*30).toISOString(), description:'A student research program focused on applied science projects.', requirements:['Grades 9-11'], tags:['Research','Science']})
    refresh()
    setTitle('')
  }

  function startEdit(op:any){ setEditingOpId(op.id); setEditForm({...op}) }
  function cancelEdit(){ setEditingOpId(null); setEditForm({}) }
  function saveEdit(){ if(!editingOpId) return; updateOpportunity(editingOpId, editForm); cancelEdit(); refresh() }

  function handleCourseEdit(c:any){ const newTitle = prompt('Edit course title', c.title); if(newTitle){ updateCourse(c.id, {title:newTitle}); refresh() } }

  return (
    <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2 bg-white p-4 rounded-lg shadow-sm">
        <h3 className="font-semibold">Manage Opportunities</h3>
        <div className="mt-3 space-y-2">
          {ops.map(o=> (
            <div key={o.id} className="p-3 border rounded">
              {editingOpId===o.id? (
                <div className="space-y-2">
                  <input value={editForm.title||''} onChange={e=>setEditForm({...editForm, title: e.target.value})} className="w-full border p-2 rounded" />
                  <input value={editForm.category||''} onChange={e=>setEditForm({...editForm, category: e.target.value})} className="w-1/2 border p-2 rounded mt-1" />
                  <input value={editForm.format||''} onChange={e=>setEditForm({...editForm, format: e.target.value})} className="w-1/2 border p-2 rounded mt-1" />
                  <input value={editForm.deadline? new Date(editForm.deadline).toISOString().slice(0,10): ''} onChange={e=>setEditForm({...editForm, deadline: new Date(e.target.value).toISOString()})} type="date" className="border p-2 rounded mt-1" />
                  <textarea value={editForm.description||''} onChange={e=>setEditForm({...editForm, description: e.target.value})} className="w-full border p-2 rounded mt-1" />
                  <div className="flex gap-2">
                    <button onClick={saveEdit} className="px-3 py-1 bg-indigo-600 text-white rounded-md">Save</button>
                    <button onClick={cancelEdit} className="px-3 py-1 border rounded-md">Cancel</button>
                  </div>
                </div>
              ) : (
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-medium">{o.title}</div>
                    <div className="text-sm text-gray-600">{o.category} • {o.format} • {new Date(o.deadline).toLocaleDateString()}</div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={()=>startEdit(o)} className="text-indigo-600">Edit</button>
                    <button onClick={()=>{ deleteOpportunity(o.id); refresh() }} className="text-red-600">Delete</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-4">
          <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="New opportunity title" className="border p-2 rounded-md w-full" />
          <div className="mt-2 flex justify-end">
            <button onClick={handleAddOp} className="px-3 py-1 bg-indigo-600 text-white rounded-md">Add Opportunity</button>
          </div>
        </div>
      </div>

      <aside className="bg-white p-4 rounded-lg shadow-sm">
        <h3 className="font-semibold">Manage Courses</h3>
        <div className="mt-3 space-y-2">
          {courses.map(c=> (
            <div key={c.id} className="p-3 border rounded flex justify-between items-center">
              <div>
                <div className="font-medium">{c.title}</div>
                <div className="text-sm text-gray-600">{c.level}</div>
              </div>
              <div className="flex gap-2">
                <button onClick={()=>handleCourseEdit(c)} className="text-indigo-600">Edit</button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4">
          <button onClick={()=>{ addCourse({id:'course_'+Date.now(), title:'New Course', level:'Beginner', description:'A focused short course to build essential skills.', lessons:[], materials:[]}); refresh() }} className="px-3 py-1 bg-indigo-600 text-white rounded-md">Create Course</button>
        </div>

        <div className="mt-4">
          <h4 className="font-semibold">Statistics</h4>
          <div className="mt-2 text-sm text-gray-700">
            Total opportunities: {ops.length}
            <br />Total courses: {courses.length}
          </div>
        </div>
      </aside>
    </div>
  )
}
