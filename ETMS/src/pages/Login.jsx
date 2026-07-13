import { useState } from "react"


const Login = ({fnx}) => {

  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');

  function changeEmail(e) {
    setEmail(e.target.value);
  }
  function changePass(e) {
    setPass(e.target.value);
  }
  function submitHandler(e) {
    e.preventDefault();
    fnx(email, pass);
    console.log('form is submitted by', email, ' pass is ', pass);
    setEmail('');
    setPass('');
  }
  return (
    <div className='h-screen w-screen bg-[#1c1c1c] flex justify-center items-center'>
      <div className='w-140 h-3/4 border-2 border-gray-500 rounded-2xl flex justify-center flex-col'>
        <h1 className='text-3xl text-center text-white'>Login</h1>
        <form onSubmit={(e)=>{submitHandler(e)}} className='flex flex-col gap-6 text-white p-10'>
          <input required type='email' value={email} onChange={(e) => { changeEmail(e) }} placeholder='Enter your email' className='border-2 rounded-xl border-gray-500 py-2 px-3 text-xl' />
          <input required type='password' value={pass} onChange={(e) => { changePass(e) }} placeholder='Enter password' className='border-2 rounded-xl border-gray-500 py-2 px-3 text-xl' />
          <button type='submit' className='bg-white mt-10 py-2 transition-all duration-100 ease-in text-xl text-black cursor-pointer hover:bg-gray-300'>Login</button>
        </form>
      </div>
    </div>
  )
}

export default Login