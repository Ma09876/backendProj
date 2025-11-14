import { Link, useNavigate } from "react-router-dom"
import { useState } from 'react'
import axios from 'axios'

export default () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const emailHanlder = (e) => {
        setEmail(e.target.value)
    }

    const passwordHanlder = (e) => {
        setPassword(e.target.value)
    }

    const navigate = useNavigate()
    const formHandler = async (e) => {
        e.preventDefault()

        console.log(email)
        console.log(password)
        try {
            const response = await axios.post('http://localhost:5000/users/login', {
                email: email,
                password: password,
            }, {
                withCredentials: true,
            })
            if (response.status = 200) {
                navigate(`/profile/${response.data.user._id}`)
                window.location.reload();
            }

            console.log(response)

        } catch (err) {
            console.log(err)
        }

    }
    return (
        <main className="w-full h-screen flex flex-col items-center justify-center px-4">
            <div className="max-w-sm w-full text-gray-600 space-y-5">
                <div className="text-center pb-8">
                    <div className="mt-5">
                        <h3 className="text-gray-800 text-2xl font-bold sm:text-3xl">Log in to your account</h3>
                    </div>
                </div>
                <form
                    onSubmit={(e) => formHandler(e)}
                    className="space-y-5"
                >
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
                            value={password}
                            type="password"
                            required
                            className="w-full mt-2 px-3 py-2 text-gray-500 bg-transparent outline-none border focus:border-indigo-600 shadow-sm rounded-lg"
                        />
                    </div>
                    <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-x-3">
                            <input type="checkbox" id="remember-me-checkbox" className="checkbox-item peer hidden" />
                            <label
                                htmlFor="remember-me-checkbox"
                                className="relative flex w-5 h-5 bg-white peer-checked:bg-indigo-600 rounded-md border ring-offset-2 ring-indigo-600 duration-150 peer-active:ring cursor-pointer after:absolute after:inset-x-0 after:top-[3px] after:m-auto after:w-1.5 after:h-2.5 after:border-r-2 after:border-b-2 after:border-white after:rotate-45"
                            >
                            </label>
                            <span>Remember me</span>
                        </div>

                    </div>
                    <button
                        className="w-full px-4 py-2 text-white font-medium bg-[#347c8d] hover:bg-[#4497aa] rounded-lg duration-150"
                    >
                        Sign in
                    </button>
                </form>

                <p className="text-center">Don't have an account? <Link to="/signup" className="font-medium text-[#347c8d] hover:text-[#3d9aaf]">Sign up</Link></p>
            </div>
        </main>
    )
}