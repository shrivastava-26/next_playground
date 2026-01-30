import { blogConfigIT } from "./config/blogConfig"

const It = () => {
  return (
    <div>
      {
        blogConfigIT.map((m,id)=><span key={id}>{m.title}</span>)
      }
    </div>
  )
}

export default It
