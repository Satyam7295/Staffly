import React, { useState } from 'react'

const Login = ({handleLogin}) => {

    

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')


    const submitHandler = (e)=>{
        e.preventDefault()
        handleLogin(email,password)
        setEmail("")
        setPassword("")
    }


  return (
    <div className='flex h-screen w-screen items-center justify-center px-4'>
        <div className='flex flex-col md:flex-row gap-8 border-2 rounded-xl border-emerald-600 p-10 md:p-14 bg-black/40 backdrop-blur'>
            <div className='md:min-w-[260px] bg-emerald-900/30 border border-emerald-700/60 rounded-lg p-5 text-left'>
                <h2 className='text-xl font-semibold text-emerald-200 mb-3'>Quick login</h2>
                <div className='space-y-2 text-sm text-gray-200'>
                    <p><span className='font-semibold text-emerald-100'>Admin</span>: admin@me.com<br/>Pass: 123</p>
                    <p><span className='font-semibold text-emerald-100'>Employee</span>: employee2@example.com<br/>Pass: 123</p>
                </div>
            </div>
            <div className='flex flex-col items-center'>
                <div className='flex flex-col items-center mb-8'>
                    <img src="/logo.jpg" alt="Staffly logo" className='h-16 w-16 rounded-full object-cover shadow-lg shadow-emerald-500/40 mb-3' />
                    <h1 className='text-3xl font-semibold text-emerald-300 tracking-tight'>Staffly</h1>
                    <p className='text-sm text-gray-300 mt-1'>Smart staff tasking made simple</p>
                </div>
                <form 
                onSubmit={(e)=>{
                    submitHandler(e)
                }}
                className='flex flex-col items-center justify-center'
                >
                    <input 
                    value={email}
                    onChange={(e)=>{
                        setEmail(e.target.value)
                    }}
                    required 
                    className='outline-none bg-transparent border-2 border-emerald-600 font-medium text-lg py-2 px-6 rounded-full placeholder:text-gray-400' type="email" placeholder='Enter your email' 
                    />
                    <input
                    value={password}
                    onChange={(e)=>{
                        setPassword(e.target.value)
                    }}
                    required 
                    className='outline-none bg-transparent border-2 border-emerald-600 font-medium text-lg py-2 px-6 rounded-full mt-3 placeholder:text-gray-400' type="password" placeholder='Enter password' />
                    <button className='mt-7 text-white border-none outline-none hover:bg-emerald-700 font-semibold bg-emerald-600 text-lg py-2 px-8 w-full rounded-full placeholder:text-white'>Log in</button>
                </form>
            </div>
        </div>
    </div>
  )
}

export default Login