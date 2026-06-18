import React from 'react'

export default function Calendar(){
  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md">
      <h1 className="text-xl font-semibold">Deadlines Calendar</h1>
      <p className="mt-2 text-sm text-gray-600">A simple calendar view showing upcoming deadlines and recommended actions for the next 90 days.</p>
      <div className="mt-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-3 border rounded">
            <div className="font-medium">Next 7 days</div>
            <div className="text-sm text-gray-600 mt-2">Review your saved opportunities and prioritize urgent deadlines.</div>
          </div>
          <div className="p-3 border rounded">
            <div className="font-medium">Next 30 days</div>
            <div className="text-sm text-gray-600 mt-2">Consider applying to 1–2 targeted programs and schedule time for coursework.</div>
          </div>
          <div className="p-3 border rounded">
            <div className="font-medium">Next 90 days</div>
            <div className="text-sm text-gray-600 mt-2">Plan portfolio updates, mentor meetings, and summer program applications.</div>
          </div>
        </div>
      </div>
    </div>
  )
}
