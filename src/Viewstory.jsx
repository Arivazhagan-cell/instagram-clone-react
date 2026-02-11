import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

function Viewstory() {
    const { id,tot } = useParams()
    const [story, setStory] = useState(null)
    const navigate=useNavigate();

    useEffect(() => {
        fetch(`http://localhost:3000/stories/${id}`)
            .then(res => {
                if (!res.ok) throw new Error("Story not found")
                return res.json()
            })
            .then((data) => {
                setStory(data)
                console.log(data);
            })
            .catch(err => console.error(err))
    }, [id])
    if (id > tot || id<=0){
        navigate('/');
    }
    return (
        <div>
            {story ? (
                <div className='ms-50 m-10'>
                    <h2 className='ms-11'>{story.username}</h2>
                    <div className='flex'>
                        <Link to={`http://localhost:5173/story/${Number(id)-1}/${tot}`}>
                            <svg className='mt-100 me-4' xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"></path></svg>
                        </Link>
                        <img className='h-200 w-120 object-center' src={story.storyMedia}></img>
                        <Link to={`http://localhost:5173/story/${Number(id)+1}/${tot}`}>
                            <svg className='mt-100 ms-4' xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokLinejoin="round"><path d="m9 18 6-6-6-6"></path></svg>
                        </Link>
                    </div>
                    <p className='ms-11'>{story.caption}</p>
                    
                </div>
            ) : (
                <div>Loading...</div>
            )}
        </div>
    )
}

export default Viewstory
