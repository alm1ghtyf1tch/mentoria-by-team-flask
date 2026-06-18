export type Opportunity = {
  id: string
  title: string
  category: string
  format: string
  deadline: string
  description: string
  requirements: string[]
  tags: string[]
}

export type Course = {
  id: string
  title: string
  level: string
  description: string
  lessons: {id:string,title:string,length:number}[]
  materials: string[]
}
