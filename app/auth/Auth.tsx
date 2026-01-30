'use client'
import Button from "@/components/ui/Button"
import Input from "@/components/ui/Input"
import { emitWarning } from "process"
import { useState } from "react"

const Auth = () => {

    const [isLoggedIn,setIsLoggedIn] = useState(false)
    const [input, setInput] = useState("")
    const [formData, setFormData] = useState({
      name:"",
      email:"",
      pwd:""
    })

    const handleSubmit = (e)=>{
      e.preventDefault()

    }


  return (

    <>
      <p onClick={()=>setIsLoggedIn(!isLoggedIn)}>{isLoggedIn ? "sign up": "log in"}</p>
     <form className="flex justify-center items-center gap-2 flex-col h-screen border-red-900 p-4 m-4" onSubmit={handleSubmit}>
      {
        !isLoggedIn &&  <Input type='text' placeholder='name' name='name' value={formData.name} onchange={(e)=>setInput(e.target.value)} />

      }
      <Input type='email' placeholder='email' name='email' value={formData.email} onchange={(e)=> setInput(e.target.value)}/>
      <Input type='password' placeholder='password' name='pwd' value={formData.pwd} onchange={(e)=>setInput(e.target.value)} />
      <div className="flex gap-3">
      <Button type='reset'>{isLoggedIn ? "Login": "Sign Up"}</Button>
      <Button type="submit">Submit</Button>
      </div>
    </form>
    </>
   
  )
}

export default Auth
