"use client"

import { useEffect } from "react"
import Image from "next/image"

export default function AboutSection() {
  useEffect(() => {
    // Initialize Lottie animation when component mounts
    const initializeLottie = async () => {
      try {
        console.log("[v0] Lottie animation would be loaded here")

        const handleScroll = () => {
          const scrollY = window.scrollY || window.pageYOffset
          if (scrollY >= 700) {
            console.log("[v0] Starting lottie animation")
          }
        }

        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
      } catch (error) {
        console.error("[v0] Error loading lottie animation:", error)
      }
    }

    initializeLottie()
  }, [])

  return (
    <section className="empower-area section-link" id="about">
      <div className="ellipse ellipse-3"></div>
      <div className="dots-background dotsBackground"></div>

      {/* Lottie Animation Container */}
      <div id="lottie-empower"></div>

      <div className="container empower-container">
        <div className="empower-content">
          <div className="row empower-top">
            {/* Main Content */}
            <div className="col-lg-6 col-xl-6">
              <div className="empower-head-text text-center text-lg-start">
                <h2 style={{ color: "#ffc700" }}>Empowering the Future of Blockchain</h2>
                <p>
                  MetaFusion Labs is a blockchain solutions company officially registered in Panama, serving as the
                  parent organization behind the ECM Ecosystem. With a strong focus on developing decentralized
                  infrastructure, MetaFusion Labs partners strategically with BlockVerse Solutions LLC—an industry
                  leader in token issuance and blockchain development—to deliver scalable, innovative Web3 solutions.
                </p>
              </div>
            </div>

            {/* Logo Thumbnails */}
            <div className="col-lg-6 col-xl-5">
              <div className="logo-thumbnails">
                <div className="logo-thumbnails-set" id="target-box"></div>
              </div>
              <div className="empower-image-flip d-block d-xl-none">
                <Image src="/images/logo2.png" alt="MetaFusion Labs" width={600} height={400} />
              </div>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="empower-bottom">
            <div className="row g-5">
              {/* Card 1 */}
              <div className="col-md-6 col-xl-3">
                <div className="single-empower-card single-empower-card-1">
                  <div className="d-flex mb-4 mb-md-0 flex-md-column gap-3 align-items-center align-items-md-start">
                    <Image
                      className="empower-icon"
                      src="/images/icon/power-1.jpg"
                      alt="Blockchain Infrastructure"
                      width={80}
                      height={80}
                    />
                    <h3 className="p-0 pt-md-3 pb-md-3">Blockchain Infrastructure</h3>
                  </div>
                  <p>
                    MetaFusion Labs is a blockchain solutions company officially registered in Panama, serving as the
                    parent organization behind the ECM Ecosystem.
                  </p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="col-md-6 col-xl-3">
                <div className="single-empower-card">
                  <div className="d-flex mb-4 mb-md-0 flex-md-column gap-3 align-items-center align-items-md-start">
                    <Image
                      className="empower-icon"
                      src="/images/icon/power-2.jpg"
                      alt="Ensure Accessibility"
                      width={80}
                      height={80}
                    />
                    <h3 className="p-0 pt-md-3 pb-md-3">Ensure Accessibility</h3>
                  </div>
                  <p>
                    Make Web3 tools and platforms easy to use and available to everyone—businesses and individuals
                    alike.
                  </p>
                </div>
              </div>

              {/* Card 3 */}
              <div className="col-md-6 col-xl-3">
                <div className="single-empower-card single-empower-card-3">
                  <div className="d-flex mb-4 mb-md-0 flex-md-column gap-3 align-items-center align-items-md-start">
                    <Image
                      className="empower-icon"
                      src="/images/icon/power-3.jpg"
                      alt="Bridge Finance & Commerce"
                      width={80}
                      height={80}
                    />
                    <h3 className="p-0 pt-md-3 pb-md-3">Bridge Finance & Commerce</h3>
                  </div>
                  <p>Develop robust systems capable of supporting large-scale decentralized applications.</p>
                </div>
              </div>

              {/* Card 4 */}
              <div className="col-md-6 col-xl-3">
                <div className="single-empower-card">
                  <div className="d-flex mb-4 mb-md-0 flex-md-column gap-3 align-items-center align-items-md-start">
                    <Image
                      className="empower-icon"
                      src="/images/icon/power-4.jpg"
                      alt="Champion Decentralization"
                      width={80}
                      height={80}
                    />
                    <h3 className="p-0 pt-md-3 pb-md-3">Champion Decentralization</h3>
                  </div>
                  <p>
                    Promote transparent, decentralized technologies that empower users and remove centralized control.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
