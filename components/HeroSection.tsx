"use client"

import { useEffect } from "react"
import Image from "next/image"

export default function HeroSection() {
  useEffect(() => {
    // Create dots background
    const createDots = () => {
      const dotsContainer = document.querySelector(".dotsBackground")
      if (!dotsContainer) return

      // Clear existing dots
      dotsContainer.innerHTML = ""

      // Create 50 random dots
      for (let i = 0; i < 50; i++) {
        const dot = document.createElement("div")
        dot.className = "dot"

        // Random size between 1-3px
        const size = Math.random() * 2 + 1
        dot.style.width = `${size}px`
        dot.style.height = `${size}px`

        // Random position
        dot.style.left = `${Math.random() * 100}%`
        dot.style.top = `${Math.random() * 100}%`

        // Add random classes for variety
        const classes = ["bright", "blue", "fast-twinkle", "slow-twinkle", "floating", "drifting", "swaying"]
        const randomClass = classes[Math.floor(Math.random() * classes.length)]
        dot.classList.add(randomClass)

        dotsContainer.appendChild(dot)
      }
    }

    createDots()
  }, [])

  return (
    <section className="hero-area section-link" id="home-section">
      {/* Ecosystem Icon Animations */}
      <div className="ecosystem-icon-animation">
        <div className="ecosystem-icon ecosystem-icon-1">
          <Image src="/images/icon/1.jpg" alt="Blockchain Icon 1" width={100} height={100} />
        </div>
        <div className="ecosystem-icon ecosystem-icon-2">
          <Image src="/images/icon/2.jpg" alt="Blockchain Icon 2" width={100} height={100} />
        </div>
        <div className="ecosystem-icon ecosystem-icon-3">
          <Image src="/images/icon/3.jpg" alt="Blockchain Icon 3" width={100} height={100} />
        </div>
        <div className="ecosystem-icon ecosystem-icon-4">
          <Image src="/images/icon/4.jpg" alt="Blockchain Icon 4" width={100} height={100} />
        </div>
        <div className="ecosystem-icon ecosystem-icon-5">
          <Image src="/images/icon/5.jpg" alt="Blockchain Icon 5" width={100} height={100} />
        </div>
        <div className="ecosystem-icon ecosystem-icon-6">
          <Image src="/images/icon/6.jpg" alt="Blockchain Icon 6" width={100} height={100} />
        </div>
      </div>

      {/* Background Elements */}
      <div className="ellipse ellipse-1"></div>
      <div className="ellipse ellipse-2"></div>
      <div className="toplight">
        <span className="small-shadow"></span>
      </div>
      {/* <div className="hero-line hero-line1">
        <Image src="/images/bg/line.jpg" alt="Line" width={346} height={400} />
      </div>
      <div className="hero-line hero-line2">
        <Image src="/images/bg/line.jpg" alt="Line" width={346} height={400} />
      </div> */}
      <div className="dots-background dotsBackground"></div>

      {/* Statistics Cards */}
      <div className="hero-card hero-card1">
        <h3>ECM Holders</h3>
        <p>20,153</p>
      </div>
      <div className="hero-card hero-card2">
        <h3>Total ECM Sold</h3>
        <p>20,153</p>
      </div>

      <div className="container">
        <div className="hero-content">
          {/* Hero Title */}
          <div className="style-2">
            <div className="row">
              <div className="col-xxl-10 offset-xxl-1 col-lg-10 offset-lg-1">
                <div className="hero-title reveal-wrapper">
                  <h1>
                    Architecting the Future of Digital Commerce{" "}
                    <span style={{ color: "#ffbe38" }}>MetaFusion Labs</span>
                  </h1>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Description */}
          <div className="style-3">
            <div className="row">
              <div className="col-lg-8 offset-lg-2">
                <div className="hero-title reveal-wrapper">
                  <p className="text-center mt-5">
                    Powering ECM Coin and its ecosystem—delivering scalable, low-cost, blockchain infrastructure for
                    e-commerce, trading and beyond.
                  </p>
                </div>
              </div>
            </div>
            <div className="hero-btn-wrapper position-relative mt-5">
              <a href="#" className="hero-btn">
                <div className="light-particle"></div>
                <div className="light-particle"></div>
                <div className="light-particle"></div>
                <span>
                  Start Exploring
                  <i className="fa-solid fa-arrow-right"></i>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
