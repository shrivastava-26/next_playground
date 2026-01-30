import {blogConfigBollywood, blogConfigSports} from './config/blogConfig'
const BollyWood = () => {
  return (
    <div>
      {
        blogConfigBollywood.map((m,id)=> <span key={id}>{m.title}</span>)
      }
    </div>
  )
}

export default BollyWood
