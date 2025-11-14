import { Link, useNavigate } from "react-router-dom"
import { useState } from 'react'
import axios from 'axios'

export default () => {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const nameHanlder = (e) => {
        e.preventDefault()
        setName(e.target.value)
    }

    const emailHanlder = (e) => {
        e.preventDefault();
        setEmail(e.target.value)
    }

    const passwordHanlder = (e) => {
        e.preventDefault()
        setPassword(e.target.value)
    }
    const navigate = useNavigate()

    const formHandler = async (e) => {
        e.preventDefault()
        
        try {
            const response = await axios.post('http://localhost:5000/users/createUser', {
                name, email, password
            }, {
                withCredentials: true,
            })

           

            console.log(response)
             if(response.status = 200){
                navigate('/login')
                 window.location.reload();
            }
        } catch(err){
            console.log(err)
        }
        
    }
    return (
        <main className="w-full h-screen flex flex-col items-center justify-center bg-gray-50 sm:px-4">
            <div className="w-full space-y-6 text-gray-600 sm:max-w-md">
                <div className="text-center">
                    <div className="mt-5 space-y-2">
                        <h3 className="text-gray-800 text-2xl font-bold sm:text-3xl">Create an account</h3>
                        <p className="">Already have an account? <Link to="/login" className="font-medium text-indigo-600 hover:text-indigo-500">Log in</Link></p>
                    </div>
                </div>
                <div className="bg-white shadow p-4 py-6 sm:p-6 sm:rounded-lg">
                    <form
                        onSubmit={(e) => formHandler(e)}
                        className="space-y-5"

                    >
                        <div>
                            <label className="font-medium">
                                Name
                            </label>
                            <input
                                type="text"
                                onChange={(e) => { nameHanlder(e) }}
                                value={name}
                                required
                                className="w-full mt-2 px-3 py-2 text-gray-500 bg-transparent outline-none border focus:border-indigo-600 shadow-sm rounded-lg"
                            />
                        </div>
                        <div>
                            <label className="font-medium">
                                Email
                            </label>
                            <input
                                type="email"
                                onChange={(e) => { emailHanlder(e) }}
                                value={email}
                                required
                                className="w-full mt-2 px-3 py-2 text-gray-500 bg-transparent outline-none border focus:border-indigo-600 shadow-sm rounded-lg"
                            />
                        </div>
                        <div>
                            <label className="font-medium">
                                Password
                            </label>
                            <input
                                onChange={(e) => { passwordHanlder(e) }}
                                type="password"
                                value={password}
                                required
                                className="w-full mt-2 px-3 py-2 text-gray-500 bg-transparent outline-none border focus:border-indigo-600 shadow-sm rounded-lg"
                            />
                        </div>
                        <button
                            className="w-full px-4 py-2 text-white font-medium bg-[#347c8d] hover:bg-[#409cb1] active:bg-[#42a8be] rounded-lg duration-150"
                        >
                            Create account
                        </button>
                    </form>

                </div>
            </div>
        </main>
    )
}