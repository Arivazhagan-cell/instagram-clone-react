import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Profile() {
    const [profile, setprofile] = useState("");
    const navigate = useNavigate();
    const [followers, setfollowers] = useState([]);
    const [value, setvalue] = useState(false);
    const [len, setlen] = useState(null);
    const [followed, setfollowed] = useState(0);
    const [open, setopen] = useState(false);

    useEffect(() => {
        fetch('http://localhost:3000/profile')
            .then((response) => {
                return response.json();
            }).then((data) => {
                setprofile(data);
                console.log(data);
            }).catch(err => console.log(err));

        axios.get('http://localhost:3000/followers')
            .then((response) => {
                setfollowers(response.data);
                console.log(response.data)
                    .catch(err => console.log(err))
            })
    }, [followed]);
    function handlecard() {
        setvalue(true);
    }
    useEffect(() => {
        setlen(followers.length)
    }, [handlecard])

    const handleUnfollow = async (id) => {
        axios.delete(`http://localhost:3000/followers/${id}`)
            .then(() => { alert('Unfollowed') })
            .then(setfollowed(!followed))
            .catch(err => console.log(err))
    }


    return (
        <div className=''>
            {/* Old card */}
            <div>

                <div className='mt-10 flex'>
                    <img className='rounded-full h-30 ms-90 ' src={profile.profilepic}></img>
                    <div className='flex-col ms-4'>
                        <h2 className='font-bold mt-1 ms-2 text-lg'>{profile.username}</h2>
                        <small className='ms-2 me-2'>{profile.posts} posts</small>
                        <small onClick={handlecard} className='me-2 cursor-pointer'>{len} followers</small>
                        <small >{profile.following} following</small>
                    </div>

                </div>
                <div>
                    <div className='ms-90 mt-1'>
                        <button onClick={() => {
                            navigate('/update')
                        }} className='bg-black text-amber-50 p-1 me-2 rounded-xl w-50 hover:bg-white hover:text-black transition duration-300  ' >Edit profile</button>
                        <button className='bg-black text-amber-50 p-1 rounded-xl w-50  hover:bg-white hover:text-black transition duration-300 ' >View archive</button>
                    </div>
                </div>
                <div>
                    <svg className='bg-black rounded-full border-4 border-gray-600 mt-10 ms-90' xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#c7b9b9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>
                </div>
                <div className='flex flex-row mt-4 ms-70'>
                    <svg className='basis-64' xmlns="http://www.w3.org/2000/svg" width="31" height="31" viewBox="0 0 24 24" fill="none" stroke="#030303" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"></rect><path d="M3 9h18"></path><path d="M3 15h18"></path><path d="M9 3v18"></path><path d="M15 3v18"></path></svg>
                    <svg className='basis-64' xmlns="http://www.w3.org/2000/svg" width="31" height="31" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"></path></svg>
                    <svg className='basis-64' xmlns="http://www.w3.org/2000/svg" width="31" height="31" viewBox="0 0 24 24" fill="none" stroke="#030303" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 2v2"></path><path d="M7 22v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"></path><path d="M8 2v2"></path><circle cx="12" cy="11" r="3"></circle><rect x="3" y="4" width="18" height="18" rx="2"></rect></svg>
                </div>
                <hr className='mt-2 w-150 ms-80'></hr>
                <div className="m-2 w-20 h-20 rounded-full bg-gradient-to-b from-gray-900 to-black flex items-center justify-center ms-145 mt-20">
                    <div className="w-14 h-14 rounded-full border border-white flex items-center justify-center">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#ffffff"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
                            <circle cx="12" cy="13" r="3" />
                        </svg>
                    </div>

                </div>
                <div className=''>

                    <h1 className='text-3xl font-bold ms-135'>Share Photos</h1>
                    <small className='ms-120'>When you share photos, they will appear on your profile.</small>
                    <button className='md:ms-135 border-none underline text-blue-500 cursor-pointer lg:me-120 '>Share your first photo</button>
                </div>

            </div>
            {/* New card */}
            {value && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm ">

                    {/* Modal Card */}
                    <div className="bg-gray-900 w-96 max-h-[70vh] rounded-xl shadow-xl p-4 relative">

                        {/* Header */}
                        <div className="flex justify-between items-center mb-3 border-b border-gray-700 pb-2">
                            <h2 className="text-white font-semibold">Followers</h2>
                            <svg
                                onClick={() => setvalue(false)}
                                className="cursor-pointer text-white"
                                xmlns="http://www.w3.org/2000/svg"
                                width="22"
                                height="22"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M18 6 6 18"></path>
                                <path d="m6 6 12 12"></path>
                            </svg>
                        </div>

                        {/* Followers list */}
                        <div className="overflow-y-auto max-h-[55vh] space-y-2">
                            {followers.map((follow) => (
                                <div
                                    key={follow.id}
                                    className="flex items-center bg-gray-800 rounded-lg px-3 py-2"
                                >
                                    <h2 className="text-white font-medium">
                                        {follow.username}
                                    </h2>
                                    <button
                                        onClick={() => handleUnfollow(follow.id)}
                                        className="ml-auto bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-1 rounded-lg transition"
                                    >
                                        Unfollow
                                    </button>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            )}


        </div>
    )
}

export default Profile;