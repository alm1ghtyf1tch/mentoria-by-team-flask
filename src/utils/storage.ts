import sampleData from './seed'
import { Opportunity, Course } from '../types'

const PROFILE_KEY = 'mentoria_profile'
const SAVED_OPS_KEY = 'mentoria_saved_ops'
const COURSES_KEY = 'mentoria_courses'
const ENROLLED_KEY = 'mentoria_enrolled'

if(!localStorage.getItem(COURSES_KEY)){
  localStorage.setItem(COURSES_KEY, JSON.stringify(sampleData.courses))
}
if(!localStorage.getItem('mentoria_opportunities')){
  localStorage.setItem('mentoria_opportunities', JSON.stringify(sampleData.opportunities))
}

export function saveProfile(profile:any){ localStorage.setItem(PROFILE_KEY, JSON.stringify(profile)) }
export function getProfile(){ return JSON.parse(localStorage.getItem(PROFILE_KEY)||'null') }
export function getOpportunities(): Opportunity[]{ return JSON.parse(localStorage.getItem('mentoria_opportunities')||'[]') }
export function addOpportunity(op:Opportunity){ const arr = getOpportunities(); arr.unshift(op); localStorage.setItem('mentoria_opportunities', JSON.stringify(arr)) }
export function updateOpportunity(id:string, patch:any){ const arr = getOpportunities().map(o=> o.id===id? {...o,...patch}: o); localStorage.setItem('mentoria_opportunities', JSON.stringify(arr)) }
export function deleteOpportunity(id:string){ const arr = getOpportunities().filter(o=> o.id!==id); localStorage.setItem('mentoria_opportunities', JSON.stringify(arr)) }
export function saveOpportunity(id:string){ const arr = JSON.parse(localStorage.getItem(SAVED_OPS_KEY)||'[]'); if(arr.includes(id)) { localStorage.setItem(SAVED_OPS_KEY, JSON.stringify(arr.filter((x:string)=>x!==id))); return } arr.push(id); localStorage.setItem(SAVED_OPS_KEY, JSON.stringify(arr)) }
export function getSavedOpportunities(){ const ids = JSON.parse(localStorage.getItem(SAVED_OPS_KEY)||'[]'); const all = getOpportunities(); return all.filter((o:Opportunity)=> ids.includes(o.id)) }

export function getCourses(): Course[]{ return JSON.parse(localStorage.getItem(COURSES_KEY)||'[]') }
export function addCourse(c:Course){ const arr = getCourses(); arr.unshift(c); localStorage.setItem(COURSES_KEY, JSON.stringify(arr)) }
export function updateCourse(id:string, patch:any){ const arr = getCourses().map(c=> c.id===id? {...c,...patch}: c); localStorage.setItem(COURSES_KEY, JSON.stringify(arr)) }
export function enrollCourse(id:string){ const arr = JSON.parse(localStorage.getItem(ENROLLED_KEY)||'[]'); const exists = arr.find((x:any)=> x.id===id); if(!exists){ const course = getCourses().find((c:any)=>c.id===id); arr.push({id, progress:0, title: course?.title||'Course'}); localStorage.setItem(ENROLLED_KEY, JSON.stringify(arr)) } }
export function getEnrolledCourses(){ return JSON.parse(localStorage.getItem(ENROLLED_KEY)||'[]') }
export function updateCourseProgress(id:string, progress:number){ const arr = getEnrolledCourses().map((c:any)=> c.id===id? {...c, progress}: c); localStorage.setItem(ENROLLED_KEY, JSON.stringify(arr)) }

export function getUpcomingDeadlines(){ const all = getOpportunities(); return all.filter((o:any)=> new Date(o.deadline).getTime() > Date.now()).slice(0,5) }

// Mentoria Compass enhanced
export function getCompass(){ const profile = getProfile(); const ops = getOpportunities(); if(!profile) return null
  // score by matching interests, grade, goals, and proximity
  const scores = ops.map(o=>{
    const interestMatch = o.tags.filter((t:string)=> profile.interests.includes(t)).length
    const goalMatch = profile.goals.some((g:string)=> {
      if(g.includes('University') && o.tags.includes('University Admissions')) return true
      if(g.includes('Scholarships') && o.tags.includes('Scholarships')) return true
      if(g.includes('Research') && o.tags.includes('Research')) return true
      return false
    })
    const gradeMatch = o.requirements.join(' ').includes(profile.grade)
    const urgencyDays = (new Date(o.deadline).getTime()-Date.now())/(1000*60*60*24)
    const score = Math.min(100, 25*interestMatch + (goalMatch?25:0) + (gradeMatch?25:0) + Math.max(0, 25 - urgencyDays))
    const reasons = [] as string[]
    if(interestMatch) reasons.push('Interest alignment')
    if(goalMatch) reasons.push('Supports your goal')
    if(gradeMatch) reasons.push('Appropriate for your grade')
    if(urgencyDays<14) reasons.push('Deadline approaching')
    return {...o, score: Math.round(score), reasons}
  })
  scores.sort((a:any,b:any)=> b.score - a.score)
  const best = scores[0]
  const reason = best.reasons.join(' • ') || `Related to your interests`
  // simple roadmap: next 12 months suggestions by grade
  const roadmap = {
    grade: profile.grade,
    steps: profile.grade==='8'? ['Explore clubs and short courses', 'Enter school competitions','Build a portfolio of projects'] : profile.grade==='9'? ['Join regional competitions','Start a small research project','Take advanced classes'] : profile.grade==='10'? ['Target summer programs','Prepare for olympiads and hackathons','Speak with mentors about universities'] : ['Apply to scholarships','Pursue research internships','Focus on standardized tests']
  }
  return {bestAction:{id:best.id,title:best.title, score:best.score, urgency: Math.round((new Date(best.deadline).getTime()-Date.now())/(1000*60*60*24)), reason}, recommendations: scores.slice(0,8), roadmap}
}

export function getCompassRecommendations(){ const c = getCompass(); return c? c.recommendations: [] }

// New helper: generate certificate data when course fully completed
export function generateCertificate(courseId:string){ const enrolled = getEnrolledCourses().find((c:any)=> c.id===courseId); if(!enrolled) return null; if((enrolled.progress||0) < 1) return null; return {id: 'cert_'+courseId+'_'+Date.now(), courseTitle: enrolled.title, student: getProfile()?.grade? `Grade ${getProfile().grade} student`: 'Student', issuedAt: new Date().toISOString() } }

// New helper: return match score for a specific opportunity id
export function getOpportunityMatch(opId:string){ const recs = getCompassRecommendations(); const found = recs.find((r:any)=> r.id===opId); if(found) return found.score
  // fallback compute simple score
  const profile = getProfile(); if(!profile) return 0
  const op = getOpportunities().find(o=> o.id===opId)
  if(!op) return 0
  const interestMatch = op.tags.filter((t:string)=> profile.interests.includes(t)).length
  const gradeMatch = op.requirements.join(' ').includes(profile.grade)
  const urgencyDays = (new Date(op.deadline).getTime()-Date.now())/(1000*60*60*24)
  const score = Math.min(100, 30*interestMatch + (gradeMatch?30:0) + Math.max(0, 20 - urgencyDays))
  return Math.round(score)
}
