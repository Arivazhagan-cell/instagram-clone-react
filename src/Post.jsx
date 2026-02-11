import React, { useEffect, useState } from 'react'

function Post() {
    const[posts,setposts]=useState([]);
    useEffect(()=>{
        fetch('http://localhost:3000/posts')
        .then((response) => {
            return response.json();
        }).then((data) => {
            setposts(data);
            console.log(data);
        }).catch(err => console.log(err))
    },[]);
  return (
    <div>
        {posts.length > 0 ? (
            <div>
              {posts.map((post) =>(
                <div key={post.id}> 
                    <div className='flex flex-row'>
                        <img className='m-1.5 h-10 w-10 rounded-full' alt='profile-pic' src={post.profilePic}></img>
                        <h3 className='ms-2 mt-2'>{post.username}</h3>
                    </div>
                    <div>
                        <img className='sm:h-70 w-120 lg:h-80' src={post.postImage}></img>
                    </div>
                      <div className='flex m-1'>
                          <button>
                              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
                          </button>
                          <h4 className='ms-0.5'>{post.likes}</h4>
                          <svg className='ms-1' xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"></path></svg>
                          <h4>{post.comments.length}</h4>
                          <svg className='ms-1' xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"></path><path d="m21.854 2.147-10.94 10.939"></path></svg>

                          <svg className='ms-85' xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"></path></svg>
                      </div>
                      <div> 
                        <p>{post.caption}</p>
                      </div>
                </div>
              ))}
            </div>
        ) :(
            <div>Loading</div>
        )}
    </div>
  )
}

export default Post;