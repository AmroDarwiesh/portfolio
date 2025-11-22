document.addEventListener("DOMContentLoaded", () => {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector(".hamburger")
    const navLinks = document.querySelector(".nav-links")
    const navLinksItems = document.querySelectorAll(".nav-links li a")
  
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active")
      navLinks.classList.toggle("active")
    })
  
    // Close mobile menu when clicking a link
    navLinksItems.forEach((item) => {
      item.addEventListener("click", () => {
        hamburger.classList.remove("active")
        navLinks.classList.remove("active")
      })
    })
  
    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        e.preventDefault()
        const targetId = this.getAttribute("href")
        const targetElement = document.querySelector(targetId)
  
        if (targetElement) {
          window.scrollTo({
            top: targetElement.offsetTop - 70, // Offset for fixed header
            behavior: "smooth",
          })
        }
      })
    })
  
    // Scroll Animation (Fade In)
    const observerOptions = {
      threshold: 0.1,
    }
  
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1"
          entry.target.style.transform = "translateY(0)"
          observer.unobserve(entry.target)
        }
      })
    }, observerOptions)
  
    // Select elements to animate
    const animatedElements = document.querySelectorAll(
      ".about-card, .skill-category, .project-card, .cert-item, .contact-wrapper",
    )
  
    animatedElements.forEach((el) => {
      el.style.opacity = "0"
      el.style.transform = "translateY(30px)"
      el.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out"
      observer.observe(el)
    })
  
    // Glitch Effect Randomizer (Optional subtle effect)
    const glitchText = document.querySelector(".glitch")
    if (glitchText) {
      setInterval(() => {
        glitchText.style.textShadow = `
                  ${Math.random() * 4 - 2}px ${Math.random() * 4 - 2}px 0 #00f2ff,
                  ${Math.random() * 4 - 2}px ${Math.random() * 4 - 2}px 0 #ff0055
              `
        setTimeout(() => {
          glitchText.style.textShadow = "none"
        }, 100)
      }, 3000)
    }
  })
  