import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getCourses, enrollCourse, getEnrolledCourses, updateCourseProgress, generateCertificate } from '../utils/storage'
import Certificate from '../components/Certificate'

export default function CourseDetail(){
  const { id } = useParams()
  const [course, setCourse] = useState<any|null>(null)
  const [enrolled, setEnrolled] = useState<any|null>(null)

  useEffect(()=>{
    const c = getCourses().find((x:any)=> x.id===id)
    setCourse(c || null)
    const e = getEnrolledCourses().find((x:any)=> x.id===id)
    setEnrolled(e || null)
  },[id])

  if(!course) return <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md">Course not found.</div>

  function handleEnroll(){ enrollCourse(course.id); setEnrolled(getEnrolledCourses().find((x:any)=>x.id===course.id)) }
  function completeLesson(){ if(!enrolled) return; const next = Math.min(1, (enrolled.progress||0) + 1/course.lessons.length); updateCourseProgress(course.id, next); setEnrolled(getEnrolledCourses().find((x:any)=>x.id===course.id)) }

  const progress = Math.round((enrolled?.progress||0) * 100)
  const certificate = course ? generateCertificate(course.id) : null

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-semibold">{course.title}</h1>
          <div className="text-sm text-gray-600">{course.level} • {course.lessons.length} lessons</div>
        </div>
        <div>
          {!enrolled ? <button onClick={handleEnroll} className="px-3 py-1 bg-indigo-600 text-white rounded-md">Enroll</button> : <div className="text-sm text-gray-700">Enrolled • {progress}% complete</div>}
        </div>
      </div>

      <p className="mt-4 text-gray-700">{course.description}</p>

      <div className="mt-4">
        <h3 className="font-semibold">Lessons</h3>
        <ol className="mt-2 space-y-2">
          {course.lessons.map((l:any, idx:number)=> (
            <li key={l.id} className="p-3 border rounded flex justify-between items-center">
              <div>
                <div className="font-medium">{idx+1}. {l.title}</div>
                <div className="text-xs text-gray-600">Estimated {l.length} mins</div>
              </div>
              <div className="flex gap-2 items-center">
                <button onClick={completeLesson} className="px-2 py-1 bg-indigo-600 text-white rounded-md">Mark done</button>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-4">
        <h3 className="font-semibold">Materials</h3>
        <ul className="mt-2 text-sm">
          {course.materials.map((m:any)=> <li key={m} className="py-1">{m}</li>)}
        </ul>
      </div>

      <div className="mt-6 bg-gray-50 p-4 rounded">
        <div className="font-semibold">Lecture preview</div>
        <div className="mt-2 flex items-center gap-4">
          <div className="w-2/3 h-48 bg-gradient-to-br from-black/5 to-white rounded flex items-center justify-center">
            <div className="flex flex-col items-center text-gray-600">
              <div className="text-lg font-medium">Reading comprehension — Sample lesson</div>
              <div className="text-sm mt-1">12 min • Instructor: Dr. A. Nursultan</div>
            </div>
          </div>
          <div className="flex-1">
            <p className="text-sm text-gray-700">Watch this short preview to see teaching style and practice questions used in the course. Use the 'Mark done' buttons after completing lessons to track your progress.</p>
            <div className="mt-4">
              <button className="px-4 py-2 bg-indigo-600 text-white rounded-md">Play preview</button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6">
        {certificate && (
          <div>
            <Certificate data={certificate} />
            <div className="mt-3 flex gap-2">
              <a className="px-3 py-1 bg-green-600 text-white rounded-md" href={`data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(certificate))}`} download={`${certificate.id}.json`}>Download certificate</a>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
