import { Outlet } from "react-router-dom"
import SiteNavbar from "@/components/site/SiteNavbar"
import SiteFooter from "@/components/site/SiteFooter"

export default function Layout() {
  return (
    <div className="meadow-page text-foreground relative flex min-h-screen flex-col">
      <SiteNavbar />
      <main className="relative z-0 flex-1 overflow-x-hidden">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
