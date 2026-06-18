import React from 'react'

export default function Certificate({data}:{data:any}){
  if(!data) return null
  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
      <div className="text-center">
        <div className="text-sm text-gray-500">Mentoria Hub</div>
        <h2 className="text-xl font-semibold mt-2">Certificate of Completion</h2>
        <p className="mt-3 text-gray-700">This certifies that <span className="font-medium">{data.student}</span> completed the course <span className="font-medium">{data.courseTitle}</span>.</p>
        <div className="mt-4 text-sm text-gray-600">Issued: {new Date(data.issuedAt).toLocaleDateString()}</div>
      </div>
    </div>
  )
}
