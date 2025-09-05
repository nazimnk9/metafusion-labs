"use client"

import { useEffect } from "react"
import Header from "@/components/Header"
import HeroSection from "@/components/HeroSection"
import AboutSection from "@/components/AboutSection"

export default function Home() {
  useEffect(() => {
    // Load external scripts
    const loadExternalScripts = () => {
      // Bootstrap CSS
      const bootstrapCSS = document.createElement("link")
      bootstrapCSS.href = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.7/dist/css/bootstrap.min.css"
      bootstrapCSS.rel = "stylesheet"
      bootstrapCSS.integrity = "sha384-LN+7fdVzj6u52u30Kp6M/trliBMCMKTyK833zpbD+pXdCLuTusPj697FH4R/5mcr"
      bootstrapCSS.crossOrigin = "anonymous"
      document.head.appendChild(bootstrapCSS)

      // Font Awesome
      const fontAwesome = document.createElement("link")
      fontAwesome.href = "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
      fontAwesome.rel = "stylesheet"
      fontAwesome.integrity =
        "sha512-Evv84Mr4kqVGRNSgIGL/F/aIDqQb7xQ2vcrdIwxfjThSH8CSR7PBEakCr51Ck+w+/U6swU2Im1vVX0SVk9ABhg=="
      fontAwesome.crossOrigin = "anonymous"
      document.head.appendChild(fontAwesome)

      // Animate.css
      const animateCSS = document.createElement("link")
      animateCSS.href = "https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css"
      animateCSS.rel = "stylesheet"
      document.head.appendChild(animateCSS)

      // Bootstrap JS
      const bootstrapJS = document.createElement("script")
      bootstrapJS.src = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.7/dist/js/bootstrap.min.js"
      bootstrapJS.integrity = "sha384-7qAoOXltbVP82dhxHAUje59V5r2YsVfBafyUDxEdApLPmcdhBPg1DKg1ERo0BZlK"
      bootstrapJS.crossOrigin = "anonymous"
      document.body.appendChild(bootstrapJS)

      console.log("[v0] External scripts loaded successfully")
    }

    loadExternalScripts()
  }, [])

  return (
    <div>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
      </main>
    </div>
  )
}
