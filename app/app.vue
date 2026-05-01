<script setup lang="ts">
import { ref, onMounted, computed, nextTick, watch } from 'vue'
import { Heart, Utensils, Flower2, ChevronDown, CheckCircle2 } from 'lucide-vue-next'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollSmoother } from 'gsap/ScrollSmoother'


const rsvp = ref({
  firstName: '',
  lastName: '',
  attending: '',
})

const isSubmitted = ref(false)
const isMounted = ref(false)
const isMuted = ref(false)
const audioRef = ref<HTMLAudioElement | null>(null)
const isRevealed = ref(false)
const petals = ref<number[]>([])

watch(isRevealed, (revealed) => {
  if (!revealed) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
    window.scrollTo(0, 0)
  }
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

const toggleMute = () => {
  if (!audioRef.value) return

  audioRef.value.muted = !audioRef.value.muted
  isMuted.value = audioRef.value.muted

  if (!audioRef.value.muted && audioRef.value.paused) {
    audioRef.value.play().catch(() => { })
  }
}


const revealInvite = () => {
  // Create petals for transition
  petals.value = Array.from({ length: 50 }, (_, i) => i)

  // Start audio on user interaction
  if (audioRef.value) {
    audioRef.value.muted = false
    audioRef.value.currentTime = 0
    audioRef.value.play().catch(e => console.log('Audio blocked:', e))
    isMuted.value = false
  }

  // Shake animation for the seal
  gsap.to('.wax-seal', {
    x: 'random(-5, 5)',
    y: 'random(-5, 5)',
    repeat: 5,
    duration: 0.05,
    yoyo: true,
    onComplete: () => {
      // Shatter effect
      gsap.to('.wax-seal-wrapper', {
        scale: 2,
        opacity: 0,
        duration: 0.5,
        ease: 'power2.in'
      })

      gsap.to('.envelope-half.top', {
        y: '-100%',
        duration: 1.5,
        delay: 0.1,
        ease: 'expo.inOut'
      })

      gsap.to('.envelope-half.bottom', {
        y: '100%',
        duration: 1.5,
        delay: 0.1,
        ease: 'expo.inOut',
        onComplete: () => {
          isRevealed.value = true

          setTimeout(() => {
            runHeroAnimation()
          }, 100)
        }
      })
    }
  })

  // Animate petals around the click point
  setTimeout(() => {
    const petalEls = document.querySelectorAll('.petal')
    petalEls.forEach((petal) => {
      gsap.set(petal, {
        x: 0,
        y: 0,
        rotate: 'random(0, 360)',
        scale: 'random(0.5, 1.5)'
      })
      gsap.to(petal, {
        x: 'random(-1000, 1000)',
        y: 'random(-1000, 1000)',
        rotation: 'random(0, 1080)',
        opacity: 0,
        duration: 'random(2, 4)',
        ease: 'power2.out',
        delay: Math.random() * 0.3
      })
    })
  }, 300)
}

const runHeroAnimation = () => {
  const tl = gsap.timeline({
    defaults: { ease: "power3.out" }
  })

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
      opacity: 0.6
    }, "-=0.8")
    .to(".hero-label, .hero-tagline, .scroll-indicator", {
      duration: 1,
      opacity: 1,
      y: 0,
      stagger: 0.15
    }, "-=0.8")
}




onMounted(() => {

  document.body.style.overflow = 'hidden'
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


    gsap.set(".hero-label, .hero-tagline, .scroll-indicator", { y: 30, opacity: 0 });
    gsap.set(".hero-ampersand-text", { opacity: 0 });


    isMounted.value = true

    // Hero Timeline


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




  if (document.readyState === 'complete') {
    initAnimations()
  } else {
    window.addEventListener('load', initAnimations)
  }

  const startAudio = () => {
  }







})


</script>

<template>
  <!-- Wax Seal Entrance -->
  <div v-if="isMounted && !isRevealed" class="entrance-overlay" :class="{ 'pointer-events-none': petals.length > 0 }">
    <div class="envelope-half top"></div>
    <div class="envelope-half bottom"></div>

    <div class="wax-seal-container">
      <div class="wax-seal-wrapper" @click="revealInvite">
        <div class="wax-seal">
          <span class="seal-initials">K & S</span>
        </div>
        <div class="seal-instruction">Tap to Open</div>
      </div>
    </div>

    <!-- Petals for transition -->
    <div v-for="i in petals" :key="i" class="petal"></div>
  </div>

  <!-- Audio Background -->
  <audio ref="audioRef" src="/audio/wedding.mp3" preload="auto" loop playsinline />

  <!-- Mute Toggle -->
  <button id="audio-toggle" class="audio-control-btn" @click="toggleMute" aria-label="Toggle Background Music">
    <div v-if="isMuted" class="icon-wrapper">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
        class="lucide lucide-volume-x">
        <path
          d="M11 4.702a.705.705 0 0 0-1.203-.498L5.413 8.362A1 1 0 0 1 4.712 8.63H3a1 1 0 0 0-1 1v4.84a1 1 0 0 0 1 1h1.712a1 1 0 0 1 .701.268l4.384 4.158a.705.705 0 0 0 1.203-.498V4.702Z" />
        <line x1="22" x2="16" y1="9" y2="15" />
        <line x1="16" x2="22" y1="9" y2="15" />
      </svg>
    </div>
    <div v-else class="icon-wrapper">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
        class="lucide lucide-volume-2">
        <path
          d="M11 4.702a.705.705 0 0 0-1.203-.498L5.413 8.362A1 1 0 0 1 4.712 8.63H3a1 1 0 0 0-1 1v4.84a1 1 0 0 0 1 1h1.712a1 1 0 0 1 .701.268l4.384 4.158a.705.705 0 0 0 1.203-.498V4.702Z" />
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
      </svg>
    </div>
  </button>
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
                <text x="50%" y="150" text-anchor="middle" class="drawing-path hero-name-text">Kasun</text>
                <!-- Ampersand -->
                <text x="50%" y="240" text-anchor="middle" class="hero-ampersand-text font-serif">&</text>
                <!-- Sachini -->
                <text x="50%" y="350" text-anchor="middle" class="drawing-path hero-name-text">Sachini</text>
              </svg>
            </div>

            <p class="hero-tagline">
              Together with their families, they invite you to celebrate their union.
            </p>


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
                <div class="hero-date-box no-box-shadow mb-6 mt-0">
                  <div class="hero-date text-primary">
                    <span class="date-part">THURSDAY</span>
                    <span class="date-separator">, </span>
                    <span class="date-part">JUNE 4</span>
                    <span class="date-separator">, </span>
                    <span class="date-part">2026</span>
                  </div>
                  <!-- <span class="hero-save-date text-primary opacity-60">SAVE THE DATE</span> -->
                </div>
                <p class="dinner-invitation-text">
                  We invite you to join us for an evening of fine dining and celebration.
                </p>
                <div class="dinner-time-block">
                  <Utensils :size="32" class="dinner-icon-main" />
                  <span class="dinner-time">6:00 PM - 10:00 PM</span>
                </div>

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