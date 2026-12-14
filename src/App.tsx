import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom"
import Layout from "./components/Layout"
import Home from "./pages/Home"
import Services from "./pages/Services"
import MarketInfrastructure from "./pages/MarketInfrastructure"
import About from "./pages/About"
import Contact from "./pages/Contact"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route
            path="/market-infrastructure"
            element={<MarketInfrastructure />}
          />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          <Route
            path="/team"
            element={<Navigate to="/about#leadership" replace />}
          />
          <Route
            path="/challenge"
            element={<Navigate to="/market-infrastructure" replace />}
          />
          <Route
            path="/solution"
            element={<Navigate to="/market-infrastructure" replace />}
          />
          <Route path="/impact" element={<Navigate to="/services" replace />} />
          <Route
            path="/capital"
            element={<Navigate to="/services" replace />}
          />
          <Route path="/vision" element={<Navigate to="/about" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
