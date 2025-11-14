import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Image from '../assets/profileIcon.png'
import axios from 'axios'

const Profile = () => {
    const navigate = useNavigate()
    const [user, setUser] = useState(null)

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await axios.get("http://localhost:5000/users/profile", {
                    withCredentials: true
                })

                if (response.status === 200) {
                    setUser(response.data.user)
                }
            } catch (err) {
                console.log(err)
                // If unauthorized, redirect to login
                navigate('/login')
            }
        }

        fetchProfile()
    }, [navigate])

    const handleLogout = async () => {
        try {
            await axios.post("http://localhost:5000/users/logout", {}, { withCredentials: true })
            setUser(null)
            navigate('/login')
            // Refresh the page
            window.location.reload();

        } catch (err) {
            console.log(err)
        }
    }

    if (!user) return <p>Loading...</p>

    return (
        <div className='block relative min-h-screen w-screen bg-transparent pl-18 overflow-hidden box-border'>
            <h1 className='block relative text-3xl text-[#242424] font-medium mt-6'>User Profile</h1>

            <div className='flex w-full box-border mt-16 gap-x-8'>
                <img src={Image} alt="Profile Picture" className='block relative h-18 rounded-full shadow-xl border-[#858585]' />
                <div className='block relative h-full box-border overflow-hidden'>
                    <h1 className='block relative text-xl text-black font-semibold mt-2'>{user.name}</h1>
                    <p className='block relative text-sm text-black/80 '>{user.email}</p>
                </div>
            </div>

            <button
                onClick={handleLogout}
                className='block relative h-9 px-5 text-sm cursor-pointer mt-16 bg-red-500 hover:bg-red-600 active:bg-red-700 rounded-md text-white'>
                Logout
            </button>
        </div>
    )
}

export default Profile
