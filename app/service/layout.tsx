import SideNav from "@/components/SideNav"

const layout = ({children}) => {
  return (
    <div>
      <SideNav/>
      <main>{children}</main>
    </div>
  )
}

export default layout
