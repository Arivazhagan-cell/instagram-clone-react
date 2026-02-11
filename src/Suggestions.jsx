import axios from 'axios';
import React, { useEffect, useState } from 'react'

function Suggestions() {

  const[profile,setprofile]=useState(null);  
  const[Suggestions,setsuggestions]=useState([]);
  const [followedIds, setFollowedIds] = useState([]);


  useEffect(() => {
    fetch('http://localhost:3000/profile')
    .then((response) => {
      return response.json();
    }).then((data) => {
      setprofile(data);
      console.log(data);
    }).catch(err => console.log(err))
    fetch('http://localhost:3000/suggestions')
    .then((response) => {
      return response.json();
    }).then((data) => {
      setsuggestions(data);
      console.log(data);
    }).catch(err => console.log(err))
  },[]);

  const handlefollow = async (id, username) => {
  try {
    await axios.post('http://localhost:3000/followers', {
      id,
      username
    });

    setFollowedIds(prev => [...prev, id]);
    alert('Followed');
  } catch (err) {
    console.log(err);
  }
};

  return (
    <div>
      {profile && <div className='flex m-6'>
        <img className='rounded-full w-9 h-9' src={profile.profilepic} alt='User picture'></img>
        <h4 className='ms-2 mt-0.5'>{profile.username}</h4>
        <button className='h-0.5 ms-11  text-blue-600 m-none'>Switch</button>
      </div>}
      <div className='flex ms-6'>
        <p>Suggested for you</p>
        <button className='ms-auto font-bold'>See all</button>
      </div>
      <div className='mt-5'>
        {Suggestions.map((sug) => (
          <div key={sug.id} className='flex flex-row m-2 ms-6 '>
            <img className='rounded-full w-8 h-8' src={sug.profilePic} alt="suggestion"></img>
            <h4 className='ms-2'>{sug.username}</h4>
            <button onClick={() => {
                   handlefollow(sug.id,sug.username)
            } } className='h-0.5 text-blue-600 ms-auto'>Follow</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Suggestions;