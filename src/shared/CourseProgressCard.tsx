import React from 'react'

export default function CourseProgressCard({course}:{course:any}){
  const pct = Math.round((course.progress||0)*100)
  return (
    <div className="p-3 border rounded">
      <div className="font-medium">{course.title}</div>
      <div className="text-xs text-gray-600">Progress</div>
      <div className="mt-2 bg-gray-200 h-3 rounded overflow-hidden">
        <div style={{width: `${pct}%`}} className="bg-indigo-600 h-3" />
      </div>
    </div>
  )
}
