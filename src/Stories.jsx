import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Stories() {
  const[story,setstory]=useState([]);
  const navigate=useNavigate();
  let tot=0

  useEffect(() => {
    fetch('http://localhost:3000/stories')
    .then((response) => {
      return response.json()
    }).then((data) => {
      setstory(data);
      console.log("story");
      console.log(data);
    }).catch(err => console.log(err));
  },[]);
  return (
    <div className="flex gap-4 px-4 py-3 overflow-x-auto scrollbar-hide">
      <div className='hidden'>
        {tot=story.length}
      </div>
  {story.map((str) => (
    <div
      key={str.id}
      className="flex flex-col items-center min-w-[72px]"
    >
      {/* Story Ring */}
      <div className="p-[2px] rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600"
      onClick={() => {
        navigate(`/story/${str.id}/${tot}`)
      }}>
        <img
          className="w-14 h-14 rounded-full border-2 border-white object-cover"
          src={str.profilePic}
          alt={str.username}
        />
      </div>

      {/* Username */}
      <small className="mt-1 text-xs text-gray-700 truncate w-16 text-center">
        {str.username}
      </small>
    </div>
  ))}
</div>

  )
}

export default Stories;