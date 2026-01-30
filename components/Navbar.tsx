"use client"

import NavLink from "./ui/NavLink"
const Navbar = () => {
  return (
    <div className="flex justify-center bg-blend-color-burn gap-3 p-2 m-2">
      <NavLink href='/'>Home</NavLink>
      <NavLink href='/about'>About</NavLink>
      <NavLink href='/blog'>Blog</NavLink>
      <NavLink href='/service'>Service</NavLink>
    </div>
  )
}

export default Navbar
