import { Opportunity, Course } from '../types'

const opportunities: Opportunity[] = [
  {
    id: 'op_issf_2026',
    title: 'International Science Scholars Fellowship — Research Track',
    category: 'STEM',
    format: 'Hybrid',
    deadline: new Date(Date.now()+1000*60*60*24*20).toISOString(),
    description: 'An intensive research mentorship program pairing motivated secondary students with university researchers to develop applied science projects and submit to regional competitions.',
    requirements: ['Grades 10-11','Interest in research','Ability to commit 5 hours/week'],
    tags: ['Research','Science','STEM']
  },
  {
    id: 'op_eagle_hackathon',
    title: 'Eagle Regional Highschool Hackathon 2026',
    category: 'STEM',
    format: 'In-person',
    deadline: new Date(Date.now()+1000*60*60*24*10).toISOString(),
    description: 'A 48-hour team coding marathon focused on building projects that address community challenges. Prizes include mentorship and seed grants.',
    requirements: ['Grades 8-11','Team of 2-4 students'],
    tags: ['Programming','Hackathons','STEM']
  },
  {
    id: 'op_caspian_scholarship',
    title: 'Caspian Regional Merit Scholarship',
    category: 'Finance',
    format: 'Online',
    deadline: new Date(Date.now()+1000*60*60*24*60).toISOString(),
    description: 'Need-based and merit scholarship for high-achieving students from Central Asia aiming to study abroad. Requires essays and teacher recommendation.',
    requirements: ['Grades 11','Minimum GPA 3.7','Essay submission'],
    tags: ['Scholarships','University Admissions','Finance']
  },
  {
    id: 'op_bridge_economics',
    title: 'Bridge to Economics Summer School — London',
    category: 'Business',
    format: 'In-person',
    deadline: new Date(Date.now()+1000*60*60*24*45).toISOString(),
    description: 'A two-week summer programme introducing microeconomics, data analysis, and case competitions with university faculty.',
    requirements: ['Grades 10-11','Foundation in algebra'],
    tags: ['Economics','Business','Summer School']
  },
  {
    id: 'op_global_volunteer',
    title: 'Global Youth Volunteer Corps',
    category: 'Social Impact',
    format: 'Hybrid',
    deadline: new Date(Date.now()+1000*60*60*24*90).toISOString(),
    description: 'Short-term volunteer placements focused on education initiatives in local communities, with certificate and mentorship.',
    requirements: ['Age 14+','Motivation letter'],
    tags: ['Volunteer','Social Impact']
  },
  {
    id: 'op_math_olymp',
    title: 'Central Asia Math Olympiad — Qualifier Round',
    category: 'STEM',
    format: 'Online',
    deadline: new Date(Date.now()+1000*60*60*24*7).toISOString(),
    description: 'Online qualifier for the regional math olympiad. Practice problems available and coached training sessions.',
    requirements: ['Grades 8-11','Strong algebra and problem solving'],
    tags: ['Mathematics','Olympiad','STEM']
  },
  {
    id: 'op_summer_ai',
    title: 'AI & Society Summer Lab',
    category: 'STEM',
    format: 'Online',
    deadline: new Date(Date.now()+1000*60*60*24*28).toISOString(),
    description: 'Explore AI applications through guided projects, ethics seminars, and team showcases. Includes portfolio feedback for university applications.',
    requirements: ['Grades 9-11','Basic programming familiarity'],
    tags: ['Programming','AI','STEM']
  },
  {
    id: 'op_finance_intern',
    title: 'Junior Finance Analyst Internship — Almaty',
    category: 'Business',
    format: 'In-person',
    deadline: new Date(Date.now()+1000*60*60*24*40).toISOString(),
    description: 'A paid internship for motivated students to support financial analysis and learn basic valuation methods in a regional firm.',
    requirements: ['Grades 11','Math comfort','Interest in finance'],
    tags: ['Internship','Finance','Business']
  },
  {
    id: 'op_humaneconomics_comp',
    title: 'Humanitarian Economics Case Competition',
    category: 'Economics',
    format: 'Hybrid',
    deadline: new Date(Date.now()+1000*60*60*24*15).toISOString(),
    description: 'Teams analyze economic interventions in humanitarian contexts and pitch policy recommendations to a panel of experts.',
    requirements: ['Grades 10-11','Team of 3'],
    tags: ['Economics','Competitions','Social Impact']
  },
  {
    id: 'op_university_research',
    title: 'Undergraduate Lab Outreach — High School Research Internships',
    category: 'Research',
    format: 'In-person',
    deadline: new Date(Date.now()+1000*60*60*24*120).toISOString(),
    description: 'Partner with local university labs to participate in supervised research rotations in life sciences and engineering.',
    requirements: ['Grades 11','Prior lab experience preferred'],
    tags: ['Research','Science']
  }
]

const courses: Course[] = [
  {
    id: 'course_sat_english',
    title: 'SAT & Academic English Skills',
    level: 'Intermediate',
    description: 'Practical strategies for reading, grammar, and essay writing to improve standardized test scores and academic English fluency.',
    lessons: [
      {id:'l1', title:'Course introduction', length:10},
      {id:'l2', title:'Reading comprehension strategies', length:30},
      {id:'l3', title:'Grammar and sentence structure', length:25},
      {id:'l4', title:'Practice test and essay', length:40},
      {id:'l5', title:'Summary and next steps', length:10}
    ],
    materials: ['Practice passages PDF','Grammar workbook PDF']
  },
  {
    id: 'course_intro_econ',
    title: 'Introduction to Economics',
    level: 'Beginner',
    description: 'Key concepts in microeconomics, opportunity cost, and basic data interpretation for young learners interested in economics.',
    lessons: [
      {id:'e1', title:'What is economics?', length:15},
      {id:'e2', title:'Supply and demand basics', length:30},
      {id:'e3', title:'Case study: market interventions', length:25},
      {id:'e4', title:'Practice problems and mini-quiz', length:20}
    ],
    materials: ['Economics primer PDF', 'Case study slides']
  },
  {
    id: 'course_admissions',
    title: 'University Admissions Roadmap',
    level: 'Beginner',
    description: 'A step-by-step roadmap covering academic planning, extracurriculars, essays, and timeline for competitive university applications.',
    lessons: [
      {id:'a1', title:'Understanding timelines by grade', length:20},
      {id:'a2', title:'Building a strong profile', length:30},
      {id:'a3', title:'Essay planning and practice', length:35},
      {id:'a4', title:'Final checklist and templates', length:20}
    ],
    materials: ['Application checklist PDF','Essay template']
  }
]

export default {opportunities, courses}
