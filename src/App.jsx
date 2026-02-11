import React from 'react'
import Sidebar from './Sidebar';
import Feed from './Feed';
import Suggestions from './Suggestions';

function App() {
  return (
    <div className='flex h-250'>
        <div className='w-50 '><Sidebar /></div>
        <div className='w-120'><Feed /></div>
        <div className='w-60 '><Suggestions /> </div>
    </div>
  )
}

export default App; 