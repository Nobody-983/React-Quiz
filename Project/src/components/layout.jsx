import { Outlet } from "react-router-dom"
import { Nav } from "./Navbar"

function Layout() {
  return (
    <>
      <Nav />
      <Outlet />
    </>
  )
}

export default Layout