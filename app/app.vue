<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { Heart, Utensils, Flower2, ChevronDown, CheckCircle2 } from 'lucide-vue-next'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollSmoother } from 'gsap/ScrollSmoother'


const rsvp = ref({
  firstName: '',
  lastName: '',
  attending: '',
})

const isValid = computed(() => {
  return (
    rsvp.value.firstName.trim().length > 0 &&
    rsvp.value.lastName.trim().length > 0 &&
    rsvp.value.attending !== ''
  )
})

const handleSubmit = () => {

  setTimeout(() => {
    isSubmitted.value = true

    rsvp.value = {
      firstName: '',
      lastName: '',
      attending: '',
    }
  }, 500)
}

const isSubmitted = ref(false)
const isMounted = ref(false)


onMounted(() => {
  // Register plugins only on client
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother)

  const initAnimations = () => {
    // Smooth Scrolling (GSAP ScrollSmoother)
    const smoother = ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 1.5,
      effects: false
    })

    // Prepare initial states for animation before showing content
    gsap.set(".hero-label, .hero-tagline, .hero-date-box, .scroll-indicator", { y: 30, opacity: 0 });
    gsap.set(".hero-ampersand-text", { opacity: 0 });

    // Show page content once smoother is ready and layout is stable
    isMounted.value = true

    // Hero Timeline
    const tl = gsap.timeline({
      defaults: { ease: "power3.out" }
    });

    tl.to(".drawing-path", {
      duration: 2.5,
      strokeDashoffset: 0,
      ease: "power2.inOut",
      stagger: 0.3
    })
      .to(".drawing-path", {
        duration: 1.2,
        fillOpacity: 1,
        ease: "power2.out",
        stagger: 0.3
      }, "-=1.8")
      .to(".hero-ampersand-text", {
        duration: 0.8,
        opacity: 0.6,
        ease: "none"
      }, "-=0.8")
      .to(".hero-label, .hero-tagline, .hero-date-box, .scroll-indicator", {
        duration: 1,
        opacity: 1,
        y: 0,
        stagger: 0.15
      }, "-=0.8");

    // Scroll Reveal Animations
    gsap.utils.toArray(".reveal-on-scroll").forEach((elem: any) => {
      gsap.to(elem, {
        scrollTrigger: {
          trigger: elem,
          start: "top 90%",
          toggleActions: "play none none none"
        },
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out"
      });
    });
  }

  // Ensure all assets (CSS, Fonts) are fully loaded before initializing GSAP
  if (document.readyState === 'complete') {
    initAnimations()
  } else {
    window.addEventListener('load', initAnimations)
  }


})


</script>

<template>
  <div class="preloader" :class="{ 'fade-out': isMounted }">
    <div class="loader-heart"></div>
  </div>
  <div id="smooth-wrapper" :class="{ 'is-loading': !isMounted }">
    <div id="smooth-content">
      <div class="page-wrapper">
        <!-- Hero Section -->
        <section class="hero shadow-underlay">
          <div class="hero-bg-overlay">
            <svg class="hero-svg animate-pulse-slow" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <circle cx="100" cy="100" fill="none" r="70" stroke="#775652" stroke-dasharray="2 2"
                stroke-width="0.25" />
            </svg>
          </div>

          <div class="hero-content">
            <span class="hero-label">WE'RE GETTING MARRIED</span>

            <div class="hero-names-svg-container">
              <svg viewBox="0 0 800 500" class="hero-names-svg">
                <defs>
                  <linearGradient id="primaryGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" style="stop-color:var(--primary);stop-opacity:1" />
                    <stop offset="100%" style="stop-color:var(--primary);stop-opacity:1" />
                  </linearGradient>
                </defs>
                <!-- Kasun -->
                <text x="50%" y="180" text-anchor="middle" class="drawing-path hero-name-text">Kasun</text>
                <!-- Ampersand -->
                <text x="50%" y="280" text-anchor="middle" class="hero-ampersand-text font-serif">&</text>
                <!-- Sachini -->
                <text x="50%" y="400" text-anchor="middle" class="drawing-path hero-name-text">Sachini</text>
              </svg>
            </div>

            <p class="hero-tagline">
              Together with their families, they invite you to celebrate their union.
            </p>

            <div class="hero-date-box">
              <span class="hero-date">THURSDAY, JUNE 4, 2026</span>
              <span class="hero-save-date">SAVE THE DATE</span>
            </div>
          </div>

          <div class="scroll-indicator">
            <span class="scroll-text">SCROLL</span>
            <div class="scroll-line">
              <div class="scroll-dot"></div>
            </div>
          </div>

          <div class="hero-flower-top">
            <svg fill="#9a1543" viewBox="0 0 100 100">
              <path d="M0,0 Q50,0 50,50 Q0,50 0,100 Q10,50 0,0" />
            </svg>
          </div>
        </section>

        <div class="divider reveal-on-scroll">
          <div class="divider-line"></div>
          <div class="divider-icon">
            <Flower2 :size="24" />
          </div>
          <div class="divider-line"></div>
        </div>

        <!-- Dinner Section -->
        <section id="dinner" class="dinner-section reveal-on-scroll" data-speed="1.1">
          <div class="container">
            <span class="event-label">THE MAIN EVENT</span>
            <h2 class="section-title">Celebration Dinner</h2>

            <div class="dinner-card">
              <div class="corner-ornament top-left">
                <svg fill="#9a1543" viewBox="0 0 100 100">
                  <path d="M0,0 Q50,0 50,50 Q0,50 0,100 Q10,50 0,0" />
                </svg>
              </div>

              <div class="dinner-card-content">
                <p class="dinner-invitation-text">
                  We invite you to join us for an evening of fine dining and celebration.
                </p>
                <div class="dinner-time-block">
                  <Utensils :size="32" class="dinner-icon-main" />
                  <span class="dinner-time">6:00 PM — 10:00 PM</span>
                </div>
                <p class="dinner-host-text">
                  Sawingir Hills<br />
                  Azalea Hall
                </p>
              </div>

              <div class="corner-ornament bottom-right">
                <svg fill="#9a1543" viewBox="0 0 100 100">
                  <path d="M0,0 Q50,0 50,50 Q0,50 0,100 Q10,50 0,0" />
                </svg>
              </div>
            </div>
          </div>
        </section>

        <!-- Venue Section -->
        <section class="venue-wrapper">
          <div id="location" class="venue-section reveal-on-scroll">
            <div class="venue-grid">
              <div class="venue-text">
                <span class="event-label">THE VENUE</span>
                <h2 class="venue-title">
                  Sawingir Hills<br />
                  <span class="venue-hall-subtitle">Azalea Hall</span>
                </h2>
                <p class="venue-address">
                  No. 215, Cooray Waththa<br />
                  Thalagala, Gonapola
                </p>
                <p class="venue-description">
                  Experience a celebration surrounded by serene landscapes and natural beauty. Our special day awaits
                  you
                  at this charming hillside retreat.
                </p>
                <a href="https://maps.app.goo.gl/rpc56HPw8JcgVV5A8" target="_blank" class="btn-primary">GET
                  DIRECTIONS</a>
              </div>
              <div class="venue-map-wrapper image-mode">
                <img src="/images/hotel_image.webp" alt="Venue" class="venue-image" loading="lazy" decoding="async"
                  width="500" height="375" />
                <div class="venue-image-overlay"></div>
              </div>
            </div>
          </div>
        </section>

        <!-- RSVP Section -->
        <section id="rsvp" class="rsvp-section reveal-on-scroll">
          <div v-if="!isSubmitted">
            <div class="rsvp-header">
              <h2 class="section-title">Join Our Celebration</h2>
              <p class="rsvp-intro">
                Please let us know if you can attend our special day.
              </p>
            </div>

            <ClientOnly>
              <form
                action="https://docs.google.com/forms/d/e/1FAIpQLSdXVKw49bjKmQ19rRwBAFfEfByW2zkuWJyn4Jg_K-H45LKorQ/formResponse"
                method="POST" target="hidden_iframe" @submit="handleSubmit">
                <div class="form-group-row">
                  <input name="entry.1213334367" v-model="rsvp.firstName" type="text" placeholder="First Name"
                    class="input-underline" required />

                  <input name="entry.1474866686" v-model="rsvp.lastName" type="text" placeholder="Last Name"
                    class="input-underline" required />
                </div>

                <div class="select-wrapper">
                  <select name="entry.505639082" v-model="rsvp.attending" class="input-underline rsvp-select" required>
                    <option value="" disabled>Will you attend?</option>
                    <option value="Joyfully Accept">Joyfully Accept</option>
                    <option value="Regretfully Decline">Regretfully Decline</option>
                  </select>

                  <ChevronDown :size="16" class="select-chevron" />
                </div>

                <div class="form-submit-container">
                  <button type="submit" class="btn-primary" :disabled="!isValid">
                    <span>SUBMIT RESPONSE</span>
                  </button>
                </div>
              </form>

              <iframe name="hidden_iframe" style="display:none;"></iframe>
            </ClientOnly>
          </div>

          <div v-else class="success-message">
            <CheckCircle2 :size="64" class="success-icon" />
            <h2 class="section-title">Thank You!</h2>
            <p class="rsvp-intro">We have received your response. We can't wait to celebrate with you!</p>
          </div>

          <div class="phone-rsvp">
            <p class="phone-rsvp-label">
              Alternatively, you may RSVP via phone:
            </p>
            <div class="phone-links">
              <a href="tel:+94716591892" class="phone-link">Kasun: +94 71 659 1892</a>
              <a href="tel:+94712850541" class="phone-link">Sachini: +94 71 285 0541</a>
            </div>
          </div>
        </section>

        <!-- Footer -->
        <footer>

          <div class="footer-divider">
            <div class="footer-divider-line"></div>
            <Heart :size="16" class="footer-star" />
            <div class="footer-divider-line"></div>
          </div>
          <p class="footer-copyright">
            ©Designed for a lifetime of love.
          </p>
        </footer>
      </div>
    </div>
  </div>
</template>