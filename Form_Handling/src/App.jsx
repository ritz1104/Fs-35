// import React, { useState } from 'react'

// const App = () => {

//   console.log('App rendering')
 
//   const [name, setName] = useState('')
//   const [email, setEmail] = useState('')

//   const [data, setData] = useState([])



//  const handleSubmit = (e)=>{
//   e.preventDefault()




//    const newCopy = [...data]

//    newCopy.push({name,email})
//    setData(newCopy)

//   setName('')
//   setEmail('')
//   }
//   return (
//     <div className='w-full h-screen flex justify-center items-center'>
    
//       <form onSubmit={handleSubmit} className='w-60 bg-zinc-200 h-72   rounded-md flex flex-col items-center justify-center gap-10'>
//         <input value={name} onChange={(e)=>{
//           setName(e.target.value)
//         }} className='border-2 rounded-md p-2' type="text" placeholder='Enter you name' />
//         <input value={email} onChange={(e)=>{
//           setEmail(e.target.value)
//         }} className='border-2 rounded-md p-2' type="text" placeholder='Enter your email' />
//         <input className='bg-blue-500  rounded-md py-3 active:scale-95 px-8' type="submit" />
//       </form>
//       <div>
//         {data.map((item,idx)=>(
//           <div key={idx}>
//             <h1>{item.name}</h1>
//           <h1>{item.email}</h1>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

// export default App





import React from 'react'
import { useForm } from 'react-hook-form'

const App = () => {

  console.log('App rendering')

 const {register,handleSubmit,reset,formState:{errors}} = useForm()

 console.log(errors)

 const handleFormSubmit = (data)=>{
  console.log(data)
  reset()
 }

  return (
    <div>

      <form onSubmit={handleSubmit(handleFormSubmit)} className='w-60 bg-zinc-200 h-72   rounded-md flex flex-col items-center justify-center gap-2'>
       <input
        {...register('name',{required:"Name is required",minLength:{
          value:3,
          message:"min 3 charcters required"
        }})}
        className='border-2 rounded-md p-2' type="text" placeholder='Enter you name' />
        {errors.name && <p className='text-red-500'>{errors.name.message}</p>}

         <input 
         {...register('email',{required:"Email is required",pattern:{
          value:'',
          message:"Invalid Email"
         }})}
         className='border-2 rounded-md p-2' type="text" placeholder='Enter your email' />
         {errors.email && <p className='text-red-500'>{errors.email.message}</p>}
         <input className='bg-blue-500  rounded-md py-3 active:scale-95 px-8' type="submit" />      
          </form>
    </div>
  )
}

export default App













