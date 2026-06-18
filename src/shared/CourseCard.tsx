import React, { useEffect, useState } from 'react'
import { Course } from '../types'
import { enrollCourse, getEnrolledCourses } from '../utils/storage'
import { useNavigate } from 'react-router-dom'

export default function CourseCard({course}:{course:Course}){
  const navigate = useNavigate()
  const [enrolled, setEnrolled] = useState<any|null>(null)

  useEffect(()=>{ setEnrolled(getEnrolledCourses().find((c:any)=> c.id===course.id) || null) },[course.id])

  function handleEnroll(){ enrollCourse(course.id); setEnrolled(getEnrolledCourses().find((c:any)=> c.id===course.id)); navigate(`/courses/${course.id}`) }
  function handlePreview(){ navigate(`/courses/${course.id}`) }

  return (
    <div className="p-4 rounded-lg shadow-sm bg-white">
      <div className="flex justify-between items-start">
        <div>
          <div className="font-semibold">{course.title}</div>
          <div className="text-xs text-gray-600">Level: {course.level}</div>
        </div>
        {enrolled && <div className="text-sm text-indigo-600">{Math.round((enrolled.progress||0)*100)}%</div>}
      </div>
      <p className="mt-2 text-sm text-gray-700">{course.description}</p>
      <div className="mt-3 flex gap-2">
        <button onClick={handleEnroll} aria-label={`Enroll in ${course.title}`} className="px-3 py-1 bg-indigo-600 text-white rounded-md">{enrolled? 'Open course' : 'Enroll'}</button>
        <button onClick={handlePreview} aria-label={`Preview ${course.title}`} className="px-3 py-1 border rounded-md">Preview</button>
      </div>
    </div>
  )
}
