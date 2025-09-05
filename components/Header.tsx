"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home-section")

  useEffect(() => {
    const sections = document.querySelectorAll(".section-link")

    const handleScroll = () => {
      let current = ""
      sections.forEach((section) => {
        const sectionTop = section.getBoundingClientRect().top - 200
        if (sectionTop <= 0) {
          current = section.getAttribute("id") || ""
        }
      })
      setActiveSection(current)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className="header-area">
      <div className="container extra-container">
        <div className="d-flex align-items-center justify-content-between header">
          <div className="logo fade-in-left">
            <Link href="/">
              <Image src="/images/logo.png" alt="MetaFusion Labs Logo" width={220} height={60} priority />
            </Link>
            <button className="mobile-bars d-lg-none d-block" onClick={toggleMenu}>
              <i className="fa-solid fa-bars-staggered"></i>
            </button>
          </div>

          <div className={`nav ${isMenuOpen ? "show" : ""}`}>
            <ul className="d-flex flex-lg-row flex-column align-items-center gx-4">
              <li className="fade-in-left nav-item-1">
                <Link
                  className={`nav-link ${activeSection === "home-section" ? "active" : ""}`}
                  href="#home-section"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Home
                </Link>
              </li>
              <li className="fade-in-left nav-item-2">
                <Link
                  className={`nav-link ${activeSection === "about" ? "active" : ""}`}
                  href="#about"
                  onClick={() => setIsMenuOpen(false)}
                >
                  About
                </Link>
              </li>
              <li className="fade-in-left nav-item-3">
                <Link
                  className={`nav-link ${activeSection === "ecmcoin" ? "active" : ""}`}
                  href="#ecmcoin"
                  onClick={() => setIsMenuOpen(false)}
                >
                  ECM Coin
                </Link>
              </li>
              <li className="fade-in-left nav-item-4">
                <Link
                  className={`nav-link ${activeSection === "ecosystem" ? "active" : ""}`}
                  href="#ecosystem"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Ecosystem
                </Link>
              </li>
              <li className="fade-in-left nav-item-5 d-block d-lg-none">
                <Link href="#footer" className="btn-1 nav-link" onClick={() => setIsMenuOpen(false)}>
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="header-btn d-lg-block d-none">
            <div className="d-flex align-items-center">
              <Link href="#" className="btn-1 fade-in-right btn-animate">
                Contact Us
              </Link>
              <div className="dropdown fade-in-right dropdown-item-animate">
                <div className="position-relative">
                  <span className="btn btn-secondary dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
                    <Image src="/images/icon/world.jpg" alt="world" width={16} height={16} />
                    <span style={{ color: "#1c1c1e" }}>EN</span>
                  </span>
                  <ul className="dropdown-menu country-dropdown">
                    <li>
                      <Link className="dropdown-item active" href="#">
                        EN
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" href="#">
                        BN
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
