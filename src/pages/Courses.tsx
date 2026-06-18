import React from 'react'
import { getCourses } from '../utils/storage'
import CourseCard from '../shared/CourseCard'

export default function Courses(){
  const courses = getCourses()
  return (
    <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
      {courses.map(c=> <CourseCard key={c.id} course={c} />)}
    </div>
  )
}
