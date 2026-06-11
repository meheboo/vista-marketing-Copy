<template>
  <!-- ======================================================= -->
  <!--   DESKTOP LAYOUT (md+): unchanged grid layout           -->
  <!-- ======================================================= -->
  <div class="hidden md:flex flex-1 flex-col relative overflow-y-auto md:overflow-hidden scrollbar-hide">
    <div class="flex-grow flex flex-col items-center px-4 md:px-6 py-2 min-h-0 relative z-10">
      <div class="home-layout-container w-full max-w-[1300px] h-full flex flex-col gap-3 md:gap-1.5 min-h-0">
        
        <div class="headline-container text-center shrink-0 w-full mb-1 md:mb-0.5">
          <h1 class="text-[20px] md:text-[26px] font-black leading-tight tracking-tight text-[var(--text-primary)]">
            Complete Learning Support. <span class="text-[var(--accent-gold)]">Better Marks. Bright Future.</span>
          </h1>
          <div class="subline-container flex flex-col md:flex-row items-center justify-center gap-1 md:gap-4 text-[var(--text-secondary)] text-[9px] md:text-[11px] font-bold uppercase tracking-wider mt-1 md:mt-0.5">
            <span class="text-center">Spoken English • Coding • Communication • Creativity • Future Skills</span>
            <span class="text-[var(--text-primary)] font-serif italic normal-case text-[11px] md:text-[13px] opacity-70">— All in One Platform</span>
          </div>
        </div>

        <div class="middle-row flex flex-col md:flex-row gap-5 h-auto md:h-[57%] min-h-0 shrink-0">
          <div class="video-container-wrapper w-full md:w-[58%] h-[300px] md:h-full min-h-0 overflow-hidden">
            <VideoPlayer />
          </div>
          <div class="features-container-wrapper w-full md:w-[42%] h-auto md:h-full min-h-0 overflow-hidden">
            <FeaturesColumn />
          </div>
        </div>

        <div class="bottom-row flex flex-col md:flex-row gap-5 h-auto md:h-[30%] min-h-0 shrink-0 mb-8 md:mb-0 justify-center items-stretch">
          <div class="pricing-container-wrapper w-full md:w-[72%] h-auto md:h-full min-h-0 flex flex-col">
            <!-- Plan Header centered above pricing cards only -->
            <div class="hidden md:flex items-center justify-center gap-3 shrink-0 mb-2 mt-4 w-full">
              <div class="h-px bg-[var(--border-light)] flex-1"></div>
              <h2 class="text-[var(--text-primary)] text-[11px] font-black uppercase tracking-widest opacity-80 text-center shrink-0 whitespace-nowrap">
                Choose the <span class="text-[var(--accent-gold)]">Best Plan</span> for Your Child
              </h2>
              <div class="h-px bg-[var(--border-light)] flex-1"></div>
            </div>
            <div id="pricing-plans" class="flex-grow min-h-0 h-full md:pt-4">
              <PricingCards class="h-full" />
            </div>
          </div>
          
          <div class="trust-container-wrapper w-full md:w-[28%] h-auto md:h-full min-h-0 rounded-[14px] p-3 flex flex-col shadow-xl overflow-hidden relative transition-colors duration-300"
               :style="{ 
                 background: themeStore.theme === 'dark'
                   ? 'linear-gradient(160deg, #1a0a3d 0%, #2A1154 60%, #1a0a3d 100%)'
                   : 'linear-gradient(160deg, #ffffff 0%, #f3e8ff 60%, #ffffff 100%)',
                 border: themeStore.theme === 'dark' ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(139, 92, 246, 0.2)'
               }">
            <div class="trust-dots" :class="themeStore.theme === 'dark' ? 'opacity-100' : 'opacity-30 invert'"></div>
            <div class="relative z-10 flex items-center gap-2 mb-3">
              <div class="h-px flex-1" style="background: linear-gradient(90deg, transparent, rgba(251,191,36,0.5))"></div>
              <h2 class="trust-heading text-[8px] font-black uppercase tracking-widest text-center shrink-0">WHY THOUSANDS TRUST US?</h2>
              <div class="h-px flex-1" style="background: linear-gradient(90deg, rgba(251,191,36,0.5), transparent)"></div>
            </div>
            <ul class="trust-list relative z-10 flex flex-row flex-wrap justify-center items-center content-center gap-x-2 gap-y-3 flex-grow min-h-0 py-2">
              <li v-for="t in trustPoints" :key="t.text" class="trust-item flex flex-col items-center gap-1.5 flex-1 min-w-[50px] max-w-[64px] group">
                <div class="hex-icon relative flex items-center justify-center">
                  <svg width="42" height="48" viewBox="0 0 52 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M26 2L49 15V45L26 58L3 45V15L26 2Z" stroke="rgba(124,58,237,0.7)" stroke-width="1.5" :fill="themeStore.theme === 'dark' ? 'rgba(124,58,237,0.18)' : 'rgba(124,58,237,0.1)'"/>
                  </svg>
                  <span class="material-symbols-outlined absolute text-[18px] text-[var(--accent-purple)] group-hover:text-[#FBBF24] transition-colors duration-300" style="font-variation-settings: 'FILL' 1">{{ t.icon }}</span>
                </div>
                <span class="trust-text text-center text-[6.5px] font-bold leading-tight mt-0.5"
                      :class="themeStore.theme === 'dark' ? 'text-white/80' : 'text-gray-700'">{{ t.text }}</span>
              </li>
            </ul>
            <button @click="scrollToPlans" class="trust-cta relative z-10 mt-3 w-full py-2.5 rounded-[10px] text-[9px] font-black uppercase tracking-widest flex items-center justify-center gap-1.5 shrink-0 group">
              Start your journey
              <span class="material-symbols-outlined text-[13px] group-hover:translate-x-0.5 transition-transform">arrow_forward</span>
            </button>
          </div>
        </div>

      </div>
    </div>
    <SubscriptionModals />
  </div>

  <!-- ======================================================= -->
  <!--   MOBILE LAYOUT (<md): Video first, then pricing        -->
  <!-- ======================================================= -->
  <div class="md:hidden flex-1 flex flex-col relative overflow-y-auto scrollbar-hide text-[var(--text-primary)] pb-6 h-[calc(100dvh-52px)]">

    <!-- For K-10 Students Badge -->
    <div class="flex justify-center mt-6">
      <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-light)] text-[var(--text-primary)] text-[10px] font-bold uppercase tracking-wider">
        <span class="material-symbols-outlined text-[12px] text-[var(--accent-purple)]" style="font-variation-settings: 'FILL' 1">school</span>
        For <span class="text-[var(--accent-gold)]">K-10</span> Students
      </div>
    </div>

    <!-- Banner Headline -->
    <div class="text-center px-4 mt-4">
      <h1 class="text-[20px] font-black leading-tight text-[var(--text-primary)]">
        Complete Learning Support.
      </h1>
      <h1 class="text-[20px] font-black leading-tight text-[var(--accent-gold)]">
        Better Marks. Bright Future.
      </h1>
      <p class="text-[8px] font-black tracking-widest text-[var(--text-secondary)] opacity-80 uppercase mt-2">
        SPOKEN ENGLISH • CODING • COMMUNICATION
      </p>
      <p class="text-[8px] font-black tracking-widest text-[var(--accent-purple)] uppercase mt-0.5">
        • CREATIVITY • FUTURE SKILLS
      </p>
      <p class="text-[10px] font-serif italic text-[var(--text-primary)] opacity-70 mt-1.5">
        — All in One Platform
      </p>
    </div>

    <!-- Video Carousel Section -->
    <div class="px-4 mt-6">
      <div class="relative rounded-2xl overflow-hidden border border-[var(--border-light)] shadow-2xl">
        <VideoPlayer />
      </div>
    </div>

    <!-- Horizontal Stats Row -->
    <div class="grid grid-cols-4 gap-1 px-4 py-3 bg-[var(--bg-secondary)] border border-[var(--border-light)] rounded-xl mx-4 mt-2">
      <div class="flex items-center gap-1.5 justify-center">
        <div class="w-8 h-8 rounded-full bg-[var(--accent-purple)]/10 flex items-center justify-center shrink-0 border border-[var(--accent-purple)]/20">
          <span class="material-symbols-outlined text-[var(--accent-purple)] text-[16px]">play_circle</span>
        </div>
        <div class="flex flex-col leading-none">
          <span class="text-[9px] font-black text-[var(--text-primary)]">15,000+</span>
          <span class="text-[7px] font-medium text-[var(--text-secondary)]">Videos</span>
        </div>
      </div>
      <div class="flex items-center gap-1.5 justify-center">
        <div class="w-8 h-8 rounded-full bg-[var(--accent-purple)]/10 flex items-center justify-center shrink-0 border border-[var(--accent-purple)]/20">
          <span class="material-symbols-outlined text-[var(--accent-purple)] text-[16px]">school</span>
        </div>
        <div class="flex flex-col leading-none">
          <span class="text-[9px] font-black text-[var(--text-primary)]">Expert</span>
          <span class="text-[7px] font-medium text-[var(--text-secondary)]">Teachers</span>
        </div>
      </div>
      <div class="flex items-center gap-1.5 justify-center">
        <div class="w-8 h-8 rounded-full bg-[var(--accent-purple)]/10 flex items-center justify-center shrink-0 border border-[var(--accent-purple)]/20">
          <span class="material-symbols-outlined text-[var(--accent-purple)] text-[16px]">lightbulb</span>
        </div>
        <div class="flex flex-col leading-none">
          <span class="text-[9px] font-black text-[var(--text-primary)] text-center">Concept Based</span>
          <span class="text-[7px] font-medium text-[var(--text-secondary)] text-center">Learning</span>
        </div>
      </div>
      <div class="flex items-center gap-1.5 justify-center">
        <div class="w-8 h-8 rounded-full bg-[var(--accent-purple)]/10 flex items-center justify-center shrink-0 border border-[var(--accent-purple)]/20">
          <span class="material-symbols-outlined text-[var(--accent-purple)] text-[16px]">devices</span>
        </div>
        <div class="flex flex-col leading-none">
          <span class="text-[9px] font-black text-[var(--text-primary)] text-center">Learn Anytime,</span>
          <span class="text-[7px] font-medium text-[var(--text-secondary)] text-center">Anywhere</span>
        </div>
      </div>
    </div>

    <!-- Everything Your Child Gets Section -->
    <div class="flex items-center justify-center gap-2 mt-8 px-4">
      <span class="text-[var(--accent-purple)] text-[10px]">◆</span>
      <h2 class="text-[var(--text-primary)] text-[12px] font-black tracking-widest uppercase">
        EVERYTHING YOUR CHILD GETS
      </h2>
      <span class="text-[var(--accent-purple)] text-[10px]">◆</span>
    </div>
    
    <div class="px-4 mt-4">
      <FeaturesColumn />
    </div>

    <!-- Choose the Best Plan Section -->
    <div class="flex items-center justify-center gap-3 mt-10 px-4">
      <div class="h-px bg-[var(--border-light)] flex-grow"></div>
      <h2 class="text-[var(--text-primary)] text-[11px] font-black tracking-wider uppercase text-center">
        CHOOSE THE <span class="text-[var(--accent-gold)]">BEST PLAN</span> FOR YOUR CHILD
      </h2>
      <div class="h-px bg-[var(--border-light)] flex-grow"></div>
    </div>

    <div class="px-4 mt-4">
      <PricingCards />
    </div>

    <!-- Secure Badge -->
    <div class="flex items-center justify-center gap-1.5 mt-4">
      <span class="material-symbols-outlined text-[13px] text-[var(--text-secondary)] opacity-80">lock</span>
      <span class="text-[var(--text-secondary)] opacity-80 text-[9px] font-semibold">Secure Payments. Cancel Anytime.</span>
    </div>

    <!-- Why Thousands Trust Us Section -->
    <div class="flex items-center justify-center gap-2 mt-10 px-4">
      <h2 class="text-[var(--accent-gold)] text-[11px] font-black tracking-wider uppercase text-center">
        WHY THOUSANDS TRUST US?
      </h2>
    </div>

    <ul class="flex flex-row justify-center items-start gap-x-2 gap-y-3 px-4 mt-4 flex-wrap">
      <li v-for="t in trustPoints" :key="t.text" class="flex flex-col items-center gap-1 w-[18%] min-w-[56px]">
        <div class="relative flex items-center justify-center w-10 h-10 shrink-0">
          <!-- Hexagon SVG -->
          <svg class="absolute inset-0 w-full h-full" viewBox="0 0 52 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M26 2L49 15V45L26 58L3 45V15L26 2Z" stroke="rgba(124, 58, 237, 0.4)" stroke-width="1.5" :fill="themeStore.theme === 'dark' ? 'rgba(124, 58, 237, 0.18)' : 'rgba(124, 58, 237, 0.1)'"/>
          </svg>
          <span class="material-symbols-outlined absolute text-[14px] text-[var(--accent-purple)]" style="font-variation-settings: 'FILL' 1">{{ t.icon }}</span>
        </div>
        <span class="text-center text-[7px] font-bold leading-tight mt-0.5 text-[var(--text-secondary)]">{{ t.text }}</span>
      </li>
    </ul>

    <!-- Bottom Gift CTA Banner -->
    <div 
      class="mx-4 mt-8 mb-10 p-5 rounded-2xl border flex flex-col items-center text-center gap-4 relative transition-colors duration-300"
      :class="themeStore.theme === 'dark' 
        ? 'border-white/10 bg-gradient-to-r from-[#180a3a] via-[#140833] to-[#180a3a] text-white' 
        : 'border-[var(--border-light)] bg-gradient-to-r from-[#ffffff] via-[#f3e8ff] to-[#ffffff] text-[var(--text-primary)]'"
    >
      <!-- Glow Background -->
      <div class="absolute -top-12 -left-12 w-24 h-24 rounded-full bg-[#8B5CF6]/10 blur-xl pointer-events-none"></div>
      <div class="absolute -bottom-12 -right-12 w-24 h-24 rounded-full bg-[#F5A623]/10 blur-xl pointer-events-none"></div>
      
      <div class="flex items-center gap-3">
        <!-- Gift Icon -->
        <span class="text-[32px]">🎁</span>
        <p 
          class="text-[12px] font-black leading-snug max-w-[200px] text-left"
          :class="themeStore.theme === 'dark' ? 'text-white' : 'text-[var(--text-primary)]'"
        >
          Give your child the best learning experience at the best price!
        </p>
      </div>
      
      <button @click="scrollToPlans" class="w-full max-w-[280px] py-2.5 rounded-full bg-[#8B5CF6] hover:bg-[#7c4ee6] text-white text-[11px] font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-95 z-10">
        START YOUR JOURNEY
        <span class="material-symbols-outlined text-[13px]">arrow_forward</span>
      </button>
      
      <p 
        class="text-[9px] font-bold tracking-wider z-10"
        :class="themeStore.theme === 'dark' ? 'text-white/60' : 'text-[var(--text-secondary)]'"
      >
        Limited Seats. Enroll Now!
      </p>
    </div>

    <!-- Floating Support Button (Mobile only) -->
    <a 
      href="https://wa.me/919745974709" 
      target="_blank"
      class="md:hidden fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-green-500/80 backdrop-blur-md border border-white/20 text-white shadow-2xl transition-all duration-300 active:scale-90"
      style="box-shadow: 0 0 20px rgba(34, 197, 94, 0.4);"
    >
      <span class="absolute inset-0 rounded-full bg-green-500/30 animate-ping pointer-events-none"></span>
      <span class="material-symbols-outlined text-[28px] font-bold">chat</span>
    </a>

    <SubscriptionModals />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import VideoPlayer from '../components/home/VideoPlayer.vue'
import FeaturesColumn from '../components/home/FeaturesColumn.vue'
import PricingCards from '../components/home/PricingCards.vue'
import SubscriptionModals from '../components/home/SubscriptionModals.vue'
import { useSubscriptionStore } from '../stores/subscription'
import { useThemeStore } from '../stores/theme'

const subscriptionStore = useSubscriptionStore()
const themeStore = useThemeStore()

const scrollToPlans = () => {
  subscriptionStore.handlePlanSelect('14months')
}

const trustPoints = [
  { text: "Designed for K–10 Students", icon: "school" },
  { text: "Karnataka State Board + CBSE Support", icon: "verified" },
  { text: "Kannada & English Medium", icon: "translate" },
  { text: "Concept Based Learning", icon: "lightbulb" },
  { text: "Builds Confidence & Communication", icon: "psychology" }
]

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed')
      }
    })
  }, { threshold: 0.05 })

  document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
    observer.observe(el)
  })
})
</script>

<style scoped>
/* Dot pattern texture */
.trust-dots {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px);
  background-size: 14px 14px;
  border-radius: 14px;
  pointer-events: none;
  z-index: 0;
}

/* Gold heading glow */
.trust-heading {
  color: #FBBF24;
  text-shadow: 0 0 14px rgba(251, 191, 36, 0.4);
}

/* CTA Button */
.trust-cta {
  background: linear-gradient(135deg, #A855F7 0%, #8b31f7 100%);
  color: #ffffff;
  border: none;
  box-shadow: 0 4px 18px rgba(168, 85, 247, 0.4), 0 2px 6px rgba(0,0,0,0.3);
  font-weight: 900;
  letter-spacing: 0.1em;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.trust-cta:hover {
  transform: translateY(-1px);
  box-shadow: 0 8px 24px rgba(168, 85, 247, 0.55);
}

/* Mobile pricing panel */
.mobile-pricing-section {
  border-bottom: 1px solid rgba(139, 92, 246, 0.15);
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.25);
}

/* Mobile video player height */
.mobile-video-section {
  height: 220px;
  border-radius: 16px;
  overflow: hidden;
}

.reveal-on-scroll {
  opacity: 0;
  transform: translateY(25px);
  transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}

.reveal-on-scroll.is-revealed {
  opacity: 1;
  transform: translateY(0);
}
</style>

