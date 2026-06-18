import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getProfile, getSavedOpportunities, getEnrolledCourses, getUpcomingDeadlines, getCompass, getCompassRecommendations, saveOpportunity } from '../utils/storage'
import OpportunityCard from '../shared/OpportunityCard'
import CourseProgressCard from '../shared/CourseProgressCard'

export default function Dashboard(){
  const [profile, setProfile] = useState<any>(null)
  const [saved, setSaved] = useState<any[]>([])
  const [enrolled, setEnrolled] = useState<any[]>([])
  const [deadlines, setDeadlines] = useState<any[]>([])
  const [compass, setCompass] = useState<any>(null)
  const [recommendations, setRecommendations] = useState<any[]>([])

  function refreshAll(){
    setProfile(getProfile())
    setSaved(getSavedOpportunities())
    setEnrolled(getEnrolledCourses())
    setDeadlines(getUpcomingDeadlines())
    setCompass(getCompass())
    setRecommendations(getCompassRecommendations())
  }

  useEffect(()=>{
    refreshAll()
  },[])

  function handleSave(id:string){
    saveOpportunity(id)
    refreshAll()
  }

  const compassRef = getCompass()

  return (
    <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <section className="bg-white p-4 rounded-lg shadow-sm">
          <h2 className="font-semibold">Best Next Action</h2>
          {compass && (
            <div className="mt-3 p-3 border rounded-md bg-indigo-50">
              <div className="font-medium">{compass.bestAction.title}</div>
              <div className="text-sm text-gray-700 mt-1">{compass.bestAction.reason}</div>
              <div className="mt-2 text-xs text-gray-600">Match: {compass.bestAction.score}% • Urgency: {compass.bestAction.urgency} days</div>
              <div className="mt-3 flex gap-2">
                <button onClick={()=>handleSave(compass.recommendations?.[0]?.id)} className="px-3 py-1 bg-indigo-600 text-white rounded-md">Save Opportunity</button>
                <Link to="/opportunities" className="px-3 py-1 border rounded-md">Explore more</Link>
                <Link to="/calendar" className="px-3 py-1 border rounded-md">Open calendar</Link>
              </div>
            </div>
          )}
        </section>

        <section className="mt-4 bg-white p-4 rounded-lg shadow-sm">
          <h3 className="font-semibold">Personal Roadmap</h3>
          <div className="mt-3 text-sm text-gray-700">
            {compassRef?.roadmap?.steps.map((s:any, i:number)=> <div key={i} className="py-1">{i+1}. {s}</div>)}
          </div>
        </section>

        <section className="mt-4 bg-white p-4 rounded-lg shadow-sm">
          <h3 className="font-semibold">Recommended for you</h3>
          <div className="mt-3 grid grid-cols-1 gap-3">
            {recommendations.length? recommendations.map((r:any)=> (
              <div key={r.id} className="p-3 border rounded flex items-center justify-between">
                <div>
                  <div className="font-medium">{r.title}</div>
                  <div className="text-xs text-gray-600">Match {r.score}% • Deadline: {new Date(r.deadline).toLocaleDateString()}</div>
                </div>
                <div className="flex gap-2">
                  <button onClick={()=>handleSave(r.id)} className="px-3 py-1 bg-indigo-600 text-white rounded-md">Save</button>
                  <Link to="/opportunities" className="px-3 py-1 border rounded-md">View</Link>
                </div>
              </div>
            )): <div className="text-sm text-gray-600">No recommendations yet — complete onboarding to get personalized suggestions.</div>}
          </div>
        </section>

        <section className="mt-4 bg-white p-4 rounded-lg shadow-sm">
          <h3 className="font-semibold">Saved Opportunities</h3>
          <div className="mt-3 space-y-3">
            {saved.length? saved.map(o=> <OpportunityCard key={o.id} opportunity={o} compact />) : <div className="text-sm text-gray-600">You haven't saved any opportunities yet. Explore opportunities to add them here.</div>}
          </div>
        </section>

        <section className="mt-4 bg-white p-4 rounded-lg shadow-sm">
          <h3 className="font-semibold">Enrolled Courses</h3>
          <div className="mt-3 space-y-3">
            {enrolled.length? enrolled.map(c=> <CourseProgressCard key={c.id} course={c} />) : <div className="text-sm text-gray-600">You are not enrolled in any courses. Browse courses to start learning.</div>}
          </div>
        </section>
      </div>

      <aside>
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <h4 className="font-semibold">Profile</h4>
          {profile? (
            <div className="mt-2 text-sm text-gray-700">
              <div>Grade {profile.grade}</div>
              <div>Interests: {profile.interests.join(', ')}</div>
              <div>Goals: {profile.goals.join(', ')}</div>
            </div>
          ): <div className="text-sm text-gray-600">No profile found. Start onboarding to personalize recommendations.</div>}
        </div>

        <div className="mt-4 bg-white p-4 rounded-lg shadow-sm">
          <h4 className="font-semibold">Upcoming Deadlines</h4>
          <div className="mt-2 text-sm space-y-2">
            {deadlines.length? deadlines.map(d=> <div key={d.id} className="p-2 border rounded">{d.title} — {new Date(d.deadline).toLocaleDateString()}</div>) : <div className="text-sm text-gray-600">No upcoming deadlines. Good work!</div>}
          </div>
        </div>
      </aside>
    </div>
  )
}
