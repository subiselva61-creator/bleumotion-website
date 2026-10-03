import { Outlet } from "react-router-dom"
import SiteNavbar from "@/components/site/SiteNavbar"
import SiteFooter from "@/components/site/SiteFooter"

export default function Layout() {
  // overflow-x containment lives on main: on the wrapper it would break the sticky nav
  return (
    <div className="bg-background text-foreground relative flex min-h-screen flex-col">
      <SiteNavbar />
      <main className="flex-1 overflow-x-hidden">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
