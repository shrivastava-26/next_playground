import { blogConfigSports } from "./config/blogConfig"
const Sports = () => {
  return (
    <div>
      {
        blogConfigSports.map((m,id)=> <span key={id}>{m.title}</span>)
      }
    </div>
  )
}

export default Sports
