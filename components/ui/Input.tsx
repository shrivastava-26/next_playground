
const Input = ({type, placeholder, name, value,onchange}) => {
  return (
    <input type={type} placeholder={placeholder} name={name} value={value} className="w-40 h-8 p-2 m-2  border-amber-300" onChange={onchange}/>
  )
}

export default Input
