<template>
  <!-- ======================================================= -->
  <!--   DESKTOP LAYOUT (md+): unchanged grid layout           -->
  <!-- ======================================================= -->
<<<<<<< HEAD
  <div class="hidden md:flex flex-1 flex-col relative overflow-y-auto scrollbar-hide">
    <div class="flex-grow flex flex-col items-center px-4 md:px-6 pt-1 pb-2 min-h-0 relative z-10">
      <div class="home-layout-container w-full max-w-[1200px] xl:max-w-[1300px] h-full flex flex-col gap-3 md:gap-1.5 min-h-0">
=======
  <div class="hidden md:flex flex-1 flex-col relative overflow-y-auto md:overflow-hidden scrollbar-hide">
    <div class="flex-grow flex flex-col items-center px-4 md:px-6 pt-1 pb-2 min-h-0 relative z-10">
      <div class="home-layout-container w-full max-w-[1300px] h-full flex flex-col gap-3 md:gap-1.5 min-h-0">
>>>>>>> master
        
        <div class="headline-container text-center shrink-0 w-full mb-1 md:mb-0.5">
          <h1 class="text-[20px] md:text-[26px] font-black leading-tight tracking-tight text-[var(--text-primary)]">
            Complete Learning Support. <span class="text-[var(--accent-gold)]">Better Marks. Bright Future.</span>
          </h1>
          <div class="subline-container flex flex-col md:flex-row items-center justify-center gap-1 md:gap-4 text-[var(--text-secondary)] text-[9px] md:text-[11px] font-bold uppercase tracking-wider mt-1 md:mt-0.5">
            <span class="text-center">Spoken English • Coding • Communication • Creativity • Future Skills</span>
            <span class="text-[var(--text-primary)] font-serif italic normal-case text-[11px] md:text-[13px] opacity-70">— All in One Platform</span>
          </div>
        </div>

<<<<<<< HEAD
        <div class="middle-row flex flex-col md:flex-row gap-5 h-auto md:h-[46%] lg:h-[48%] min-h-0 shrink-0">
          <div class="video-container-wrapper w-full md:w-[58%] h-[300px] md:h-full min-h-0">
=======
        <div class="middle-row flex flex-col md:flex-row gap-5 h-auto md:h-[48%] min-h-0 shrink-0">
          <div class="video-container-wrapper w-full md:w-[58%] h-[300px] md:h-full min-h-0 overflow-hidden">
>>>>>>> master
            <VideoPlayer />
          </div>
          <div class="features-container-wrapper w-full md:w-[42%] h-auto md:h-full min-h-0 overflow-hidden">
            <FeaturesColumn />
          </div>
        </div>

<<<<<<< HEAD
        <div class="bottom-row flex flex-col md:flex-row gap-5 h-auto md:h-[40%] lg:h-[41%] min-h-0 shrink-0 mb-8 md:mb-0">
          <div class="pricing-container-wrapper w-full md:w-[72%] h-auto md:h-full min-h-0 flex flex-col gap-3 overflow-hidden">
=======
        <div class="bottom-row flex flex-col md:flex-row gap-5 h-auto md:h-[41%] min-h-0 shrink-0 mb-8 md:mb-0">
          <div class="pricing-container-wrapper w-full md:w-[72%] h-auto md:h-full min-h-0 flex flex-col gap-3">
>>>>>>> master
            <div class="flex items-center justify-center gap-4 shrink-0 mt-1 mb-1">
              <div class="h-px bg-[var(--border-light)] flex-grow"></div>
              <h2 class="text-[var(--text-primary)] text-[11px] font-black uppercase tracking-widest opacity-80">
                Choose the <span class="text-[var(--accent-gold)]">Best Plan</span> for Your Child
              </h2>
              <div class="h-px bg-[var(--border-light)] flex-1"></div>
            </div>
<<<<<<< HEAD
            <div id="pricing-plans" class="flex-grow min-h-0 h-full overflow-hidden">
=======
            <div id="pricing-plans" class="flex-grow min-h-0 h-full">
>>>>>>> master
              <PricingCards class="h-full" />
            </div>
          </div>
          
          <div class="w-full md:w-[28%] h-auto md:h-full flex items-center justify-center min-h-0">
            <div class="trust-container-wrapper w-full h-auto md:min-h-[250px] rounded-[14px] p-3 md:py-4 flex flex-col shadow-xl overflow-hidden relative transition-colors duration-300"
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
    </div>
    <SubscriptionModals />
  </div>

  <!-- ======================================================= -->
  <!--   MOBILE LAYOUT (<md): Redesigned premium mobile UI     -->
  <!-- ======================================================= -->
  <div ref="mobileScrollContainer" class="md:hidden flex-1 flex flex-col relative overflow-y-auto scrollbar-hide bg-[var(--bg-main)] text-[var(--text-primary)] transition-colors duration-300">

    <!-- HERO SECTION with Video Player Stacked -->
    <div class="px-4 pb-6 flex flex-col gap-3 relative border-b border-[var(--border-light)]" style="padding-top: 80px;">
      <!-- Video Section (from Desktop Layout) -->
      <div style="width:100%; height:360px; border-radius:14px; overflow:hidden;">
        <VideoPlayer />
      </div>

      <!-- Hero Text -->
      <div class="flex flex-col gap-2 w-full mt-2">
        <div class="flex items-center gap-1.5">
          <span class="material-symbols-outlined text-[var(--accent-purple)] text-[14px]">school</span>
          <span class="text-[9px] font-black tracking-widest text-[var(--accent-purple)] uppercase">Vistas Learning</span>
        </div>
        <h1 class="text-[22px] font-black leading-tight tracking-tight text-[var(--text-primary)]">
          Complete Learning Support. <br>
          <span class="text-[var(--accent-gold)] italic drop-shadow-[0_0_10px_rgba(251,191,36,0.3)]">Better Marks. Bright Future.</span>
        </h1>
        <p class="text-[8px] font-black text-[var(--text-secondary)] uppercase tracking-widest leading-relaxed">
          SPOKEN ENGLISH &bull; CODING &bull; COMMUNICATION &bull; CREATIVITY &bull; FUTURE SKILLS <span class="text-[var(--accent-purple)] italic normal-case">&mdash; All in One Platform</span>
        </p>
      </div>
    </div>

    <!-- EVERYTHING YOUR CHILD GETS -->
    <div class="px-4 py-8 flex flex-col gap-6">
      <div class="flex items-center justify-center gap-3">
        <div class="text-[var(--accent-purple)] text-[10px]">◆◆◆</div>
        <h2 class="text-[11px] font-black uppercase tracking-widest text-center text-[var(--text-primary)]">EVERYTHING YOUR CHILD GETS</h2>
        <div class="text-[var(--accent-purple)] text-[10px]">◆◆◆</div>
      </div>

<<<<<<< HEAD
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-1">
=======
      <div class="grid grid-cols-3 gap-1">
>>>>>>> master
        <div 
          v-for="feature in features" 
          :key="feature.title" 
          @click="scrollToPlans"
          class="flex items-center gap-1 backdrop-blur-md relative rounded-[12px] p-1.5 hover:border-[var(--accent-purple)]/50 active:scale-[0.98] transition-all duration-300 cursor-pointer overflow-hidden group min-h-[72px]"
          :style="{ 
            background: themeStore.theme === 'dark' 
              ? `linear-gradient(135deg, rgba(30, 20, 50, 0.45) 0%, rgba(15, 10, 30, 0.8) 100%)` 
              : `linear-gradient(135deg, rgba(255, 255, 255, 0.8) 0%, rgba(240, 245, 255, 0.9) 100%)`,
            border: themeStore.theme === 'dark' ? `1.5px solid ${feature.bg}30` : `1px solid rgba(0,0,0,0.08)`,
            boxShadow: themeStore.theme === 'dark' ? `inset 0 0 15px ${feature.bg}10` : `0 4px 15px rgba(0,0,0,0.05)`
          }"
        >
          <!-- Soft background radial glow from top-left -->
          <div class="absolute inset-0 opacity-[0.12] pointer-events-none" :style="{ background: `radial-gradient(circle at 0% 0%, ${feature.bg}, transparent 70%)` }"></div>

          <!-- Left Glowing Icon (Same as Desktop View) -->
          <div class="relative z-10 shrink-0 flex items-center justify-center w-11 h-11">
            <!-- Outer intense glow -->
            <div class="absolute inset-0 rounded-full blur-[12px]" :class="themeStore.theme === 'dark' ? 'opacity-[0.85]' : 'opacity-40'" :style="{ background: feature.bg }"></div>
            
            <!-- Inner circle with glass effect -->
            <div class="relative w-9 h-9 rounded-full flex items-center justify-center overflow-hidden border backdrop-blur-md shadow-inner" 
                 :class="themeStore.theme === 'dark' ? 'border-white/30' : 'border-white/60'"
                 :style="{ background: themeStore.theme === 'dark' ? `linear-gradient(135deg, ${feature.bg}e6 0%, ${feature.bg}60 100%)` : `linear-gradient(135deg, ${feature.bg} 0%, ${feature.bg}cc 100%)` }">
              <div class="absolute top-0 left-0 w-full h-[45%] bg-white/30 rounded-t-full"></div>
              <span class="material-symbols-outlined text-white text-[20px] z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]" style="font-variation-settings: 'FILL' 1">{{ feature.icon }}</span>
            </div>
          </div>

          <!-- Title & Desc (Horizontal layout) -->
          <div class="relative z-10 flex-grow flex flex-col justify-center leading-tight min-w-0 pr-1">
            <h3 class="text-[6.5px] font-black uppercase tracking-wide leading-tight break-all" :class="themeStore.theme === 'dark' ? 'text-white' : 'text-gray-900'">{{ feature.title }}</h3>
            <p class="text-[5px] font-semibold mt-0.5 leading-normal" :class="themeStore.theme === 'dark' ? 'text-[#9CA3AF] opacity-90' : 'text-gray-600'">{{ feature.desc }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- PRICING SECTION -->
    <div ref="pricingSectionRef" class="pt-8 pb-4 flex flex-col gap-4 w-full">
      <div class="flex items-center justify-center gap-3 px-4">
        <div class="h-px bg-[var(--border-light)] flex-grow"></div>
        <h2 class="text-[11px] font-black uppercase tracking-widest text-center text-[var(--text-primary)]">
          Choose the <span class="text-[var(--accent-gold)]">Best Plan</span>
        </h2>
        <div class="h-px bg-[var(--border-light)] flex-grow"></div>
      </div>
      
      <!-- Horizontal scrolling wrapper for mobile cards -->
      <div class="relative w-full flex items-center group/carousel min-h-[220px]">
        
        <!-- Left Arrow -->
        <button 
          @click="scrollCarousel(-1)"
          class="absolute left-1 md:left-2 z-20 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(0,0,0,0.5)] active:scale-90 transition-transform"
        >
          <span class="material-symbols-outlined text-black text-[16px]">chevron_left</span>
        </button>

        <div class="relative flex flex-row overflow-x-auto snap-x snap-mandatory gap-3 pb-6 pt-6 px-4 scrollbar-hide w-full min-h-[200px]" id="mobile-pricing-plans">
          
          <div 
            v-for="plan in mobilePricingOrder"
            :key="plan.id"
            @click="subscriptionStore.handlePlanSelect(plan.id)"
            class="mobile-plan-card shrink-0 w-[78vw] snap-center relative rounded-[16px] p-4 flex flex-col gap-4 cursor-pointer transition-all duration-300"
            :class="plan.id === '14months' 
              ? 'mobile-plan-best border-[1.5px] border-[#EAB308]' 
              : plan.id === '6months'
                ? 'mobile-plan-standard-purple border border-[#6D28D9]'
                : 'mobile-plan-standard-blue border border-[#3D2B89]'"
            :style="plan.id === '14months'
              ? { background: 'linear-gradient(145deg, #1a0a3d 0%, #2a1154 40%, #1a0a3d 100%)' }
              : plan.id === '6months'
                ? { background: 'linear-gradient(145deg, #0d1a3d 0%, #0e1e52 40%, #0d1a3d 100%)' }
                : { background: 'linear-gradient(145deg, #0d0828 0%, #160e3a 40%, #0d0828 100%)' }"
          >
            <!-- Top glow overlay -->
            <div 
              class="absolute top-0 left-0 right-0 h-24 rounded-t-[16px] pointer-events-none"
              :style="plan.id === '14months' 
                ? { background: 'linear-gradient(to bottom, rgba(245,166,35,0.20) 0%, transparent 100%)' }
                : plan.id === '6months'
                  ? { background: 'linear-gradient(to bottom, rgba(59,130,246,0.20) 0%, transparent 100%)' }
                  : { background: 'linear-gradient(to bottom, rgba(124,58,237,0.18) 0%, transparent 100%)' }"
            ></div>

            <!-- Most Popular Ribbon (Centered Top) -->
            <div v-if="plan.id === '14months'" class="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#EAB308] text-black font-black text-[9px] uppercase tracking-widest px-6 py-1 shadow-md text-center" style="clip-path: polygon(5% 0%, 95% 0%, 100% 100%, 0% 100%);">
              MOST POPULAR
            </div>

            <!-- Horizontal Split layout matching mockup -->
            <div class="flex flex-row gap-3 justify-between">
              <!-- Left side: Price details -->
              <div class="flex flex-col justify-center w-[40%] shrink-0 gap-1.5 pl-1">
                <span v-if="plan.id === '14months'" class="text-[8px] font-black text-[var(--accent-gold)] uppercase tracking-wider">Best Value Plan</span>
                <span v-else class="text-[8px] font-black text-[#A78BFA] uppercase tracking-wider">Standard Plan</span>
                
                <h3 class="text-[14px] font-black leading-none text-white">{{ plan.durationName }} Plan</h3>
                <div class="flex items-center gap-1.5 mt-1">
                  <span class="text-[26px] font-black leading-none" :class="plan.id === '14months' ? 'text-[var(--accent-gold)]' : 'text-[#A78BFA]'">{{ plan.price }}</span>
                </div>
                <div class="flex items-center gap-1.5">
                  <span v-if="plan.originalPrice" class="text-[9px] font-bold text-gray-500 line-through">{{ plan.originalPrice }}</span>
                  <div class="inline-flex bg-[#4C1D95] text-white text-[6px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full shadow-md whitespace-nowrap">
                    LIMITED TIME OFFER
                  </div>
                </div>
              </div>

              <!-- Right side: Benefits checklist (2 columns) -->
              <div class="flex-grow grid grid-cols-2 gap-x-1 gap-y-1.5 py-1">
                <div v-for="feat in plan.features" :key="feat.text" class="flex items-start gap-1">
                  <div 
                    class="w-3 h-3 rounded-[3px] flex items-center justify-center shrink-0 mt-0.5"
                    :class="feat.included 
                      ? 'bg-[#4C1D95]/40 border border-[#8B5CF6]/50' 
                      : 'bg-red-500/10 border border-red-500/30'"
                  >
                    <span 
                      class="material-symbols-outlined text-[8px] font-bold"
                      :class="feat.included ? 'text-[#A78BFA]' : 'text-red-400'"
                    >
                      {{ feat.included ? 'check' : 'close' }}
                    </span>
                  </div>
                  <span 
                    class="text-[7px] font-medium leading-tight"
                    :class="feat.included ? 'text-gray-300' : 'text-gray-500 line-through opacity-60'"
                  >
                    {{ feat.text }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Subscribe Button (matching desktop) -->
            <button
              :ref="el => { if (plan.id === '14months') heroPlanSection = el }"
              @click.stop="subscriptionStore.handlePlanSelect(plan.id)"
              class="w-full py-2.5 text-[9px] font-black tracking-widest transition-all duration-300 relative z-10 border border-transparent shadow-lg rounded-full uppercase text-center mt-1 active:scale-95"
              :class="plan.id === '14months' ? 'bg-[#EAB308] text-black hover:bg-[#eab308]' : 'bg-[#8B5CF6] text-white hover:bg-[#7c4ee6]'"
            >
              SUBSCRIBE NOW
            </button>

            <!-- Trust Badges inside Plan Card -->
            <div class="border-t border-[#2D1B69] pt-3 flex justify-between items-center text-center gap-2 mt-auto">
              <div class="flex items-center justify-center gap-1.5 flex-1">
                <span class="material-symbols-outlined text-[14px] text-[var(--accent-gold)]">shield</span>
                <span class="text-[6.5px] font-medium text-gray-400 text-left leading-tight">100% Safe<br>Payments</span>
              </div>
              <div class="w-px h-6 bg-[#2D1B69]"></div>
              <div class="flex items-center justify-center gap-1.5 flex-1">
                <span class="material-symbols-outlined text-[14px] text-[var(--accent-gold)]">support_agent</span>
                <span class="text-[6.5px] font-medium text-gray-400 text-left leading-tight">24x7 Learning<br>Support</span>
              </div>
              <div class="w-px h-6 bg-[#2D1B69]"></div>
              <div class="flex items-center justify-center gap-1.5 flex-1">
                <span class="material-symbols-outlined text-[14px] text-[var(--accent-gold)]">devices</span>
                <span class="text-[6.5px] font-medium text-gray-400 text-left leading-tight">Access on<br>Mobile, Tablet & TV</span>
              </div>
            </div>
          </div>

        </div>

        <!-- Right Arrow -->
        <button 
          @click="scrollCarousel(1)"
          class="absolute right-1 md:right-2 z-20 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(0,0,0,0.5)] active:scale-90 transition-transform"
        >
          <span class="material-symbols-outlined text-black text-[16px]">chevron_right</span>
        </button>

      </div>
    </div>

    <!-- WHY THOUSANDS TRUST US? -->
    <div class="px-4 py-4">
      <div 
        class="relative rounded-[24px] p-4 overflow-hidden border transition-all duration-300"
        :style="{ 
          background: 'linear-gradient(160deg, #100628 0%, #1a0a3d 60%, #100628 100%)',
          borderColor: 'rgba(255, 255, 255, 0.08)',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)'
        }"
      >
        <!-- Dot pattern background -->
        <div class="absolute inset-0 opacity-40 pointer-events-none" style="background-image: radial-gradient(rgba(255,255,255,0.06) 1.5px, transparent 1.5px); background-size: 16px 16px;"></div>

        <!-- Heading with gold lines -->
        <div class="relative z-10 flex items-center justify-center gap-3 mb-4">
          <div class="h-px flex-1" style="background: linear-gradient(90deg, transparent, #FBBF24)"></div>
          <h2 class="text-[10px] font-black uppercase tracking-widest text-[#FBBF24] text-center shrink-0" style="text-shadow: 0 0 10px rgba(251, 191, 36, 0.3)">
            WHY THOUSANDS TRUST US?
          </h2>
          <div class="h-px flex-1" style="background: linear-gradient(90deg, #FBBF24, transparent)"></div>
        </div>

        <!-- Hexagons Row -->
        <div class="relative z-10 flex flex-row justify-between items-start gap-1 mb-4">
          <div v-for="t in trustPoints" :key="t.text" class="flex flex-col items-center gap-2 flex-1 min-w-0 group">
            <div class="relative flex items-center justify-center shrink-0 w-10 h-10">
              <svg class="absolute inset-0 w-full h-full" viewBox="0 0 52 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M26 2L49 15V45L26 58L3 45V15L26 2Z" stroke="rgba(168, 85, 247, 0.6)" stroke-width="1.5" fill="rgba(168, 85, 247, 0.15)"/>
              </svg>
              <span class="material-symbols-outlined absolute text-[16px] text-[#A855F7] group-hover:text-[#FBBF24] transition-colors duration-300" style="font-variation-settings: 'FILL' 1">{{ t.icon }}</span>
            </div>
            <span class="text-center text-[6.5px] font-bold leading-tight text-white/80 select-none">{{ t.text }}</span>
          </div>
        </div>

        <!-- Start Your Journey CTA inside mobile card -->
        <button 
          @click="scrollToPlans" 
          class="relative z-10 w-full py-3.5 rounded-[16px] bg-[#8B5CF6] text-white font-black text-[12px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-[#7c4ee6] transition-all duration-300 active:scale-[0.98] shadow-[0_6px_20px_rgba(139,92,246,0.3)]"
        >
          START YOUR JOURNEY
          <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
        </button>
      </div>
    </div>



    <!-- Sticky Most Popular Full Plan Card (Mobile only) -->
    <div 
      class="fixed-bottom-card p-4 bg-gradient-to-t from-[#070216] via-[#070216]/98 to-transparent"
      :class="{ 'is-hidden': isPlanVisible }"
    >
      <div 
        v-if="popularPlan"
        class="w-full relative rounded-[16px] p-4 flex flex-col gap-4 cursor-pointer transition-all duration-300 mobile-plan-best border-[1.5px] border-[#EAB308] shadow-[0_10px_40px_rgba(0,0,0,0.7)]"
        style="background: linear-gradient(145deg, #1a0a3d 0%, #2a1154 40%, #1a0a3d 100%);"
        @click="subscriptionStore.handlePlanSelect('14months')"
      >
        <!-- Top glow overlay -->
        <div class="absolute top-0 left-0 right-0 h-24 rounded-t-[16px] pointer-events-none" style="background: linear-gradient(to bottom, rgba(245,166,35,0.20) 0%, transparent 100%);"></div>

        <!-- Most Popular Ribbon (Centered Top) -->
        <div class="relative w-full h-6 z-10 flex items-center justify-center">
          <div class="bg-[#EAB308] text-black font-black text-[9px] uppercase tracking-widest px-6 py-1 shadow-md text-center" style="clip-path: polygon(5% 0%, 95% 0%, 100% 100%, 0% 100%);">
            MOST POPULAR
          </div>
        </div>

        <!-- Horizontal Split layout -->
        <div class="flex flex-row gap-3 justify-between relative z-10 mt-1">
          <!-- Left side: Price details -->
          <div class="flex flex-col justify-center w-[40%] shrink-0 gap-1.5 pl-1">
            <span class="text-[8px] font-black text-[var(--accent-gold)] uppercase tracking-wider">Best Value Plan</span>
            <h3 class="text-[14px] font-black leading-none text-white">14 Months Plan</h3>
            <div class="flex items-center gap-1.5 mt-1">
              <span class="text-[26px] font-black leading-none text-[var(--accent-gold)]">₹1,999</span>
            </div>
            <div class="flex items-center gap-1.5">
              <span class="text-[9px] font-bold text-gray-500 line-through">₹4,999</span>
              <div class="inline-flex bg-[#4C1D95] text-white text-[6px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full shadow-md whitespace-nowrap">
                LIMITED TIME OFFER
              </div>
            </div>
          </div>

          <!-- Right side: Benefits checklist (2 columns) -->
          <div class="flex-grow grid grid-cols-2 gap-x-1 gap-y-1.5 py-1">
            <div v-for="feat in popularPlan.features" :key="feat.text" class="flex items-start gap-1">
              <div class="w-3 h-3 rounded-[3px] flex items-center justify-center shrink-0 mt-0.5 bg-[#4C1D95]/40 border border-[#8B5CF6]/50">
                <span class="material-symbols-outlined text-[8px] font-bold text-[#A78BFA]">check</span>
              </div>
              <span class="text-[7px] font-medium leading-tight text-gray-300">
                {{ feat.text }}
              </span>
            </div>
          </div>
        </div>

        <!-- Subscribe Button -->
        <button
          @click.stop="subscriptionStore.handlePlanSelect('14months')"
          class="w-full py-2.5 text-[9px] font-black tracking-widest transition-all duration-300 relative z-10 border border-transparent shadow-lg rounded-full uppercase text-center mt-1 active:scale-95 bg-[#EAB308] text-black hover:bg-[#eab308]"
        >
          SUBSCRIBE NOW
        </button>


      </div>
    </div>

    <SubscriptionModals />
  </div>
</template>

<script setup>
import { onMounted, computed, ref, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import VideoPlayer from '../components/home/VideoPlayer.vue'
import FeaturesColumn from '../components/home/FeaturesColumn.vue'
import PricingCards from '../components/home/PricingCards.vue'
import SubscriptionModals from '../components/home/SubscriptionModals.vue'
import { useSubscriptionStore } from '../stores/subscription'
import { useThemeStore } from '../stores/theme'
import heroStudentImg from '../assets/images/hero-student.webp'
import { pricingPlans } from '../data/pricingPlans'

const subscriptionStore = useSubscriptionStore()
const themeStore = useThemeStore()
const route = useRoute()

// Re-center pricing card when navigating or changing routes
watch(() => route.path, () => {
  setTimeout(centerMobileCard, 100)
  setTimeout(centerMobileCard, 300)
  setTimeout(centerMobileCard, 600)
})

const mobileScrollContainer = ref(null)
const heroPlanSection = ref(null)
const isPlanVisible = ref(false)
let heroPlanObserver = null

const scrollToPlans = () => {
  subscriptionStore.handlePlanSelect('14months')
}

const scrollCarousel = (direction) => {
  const container = document.getElementById('mobile-pricing-plans')
  if (container) {
    container.scrollBy({ left: direction * window.innerWidth * 0.8, behavior: 'smooth' })
  }
}

// Keep the default order of pricing plans (3 Months, 6 Months, 14 Months)
const mobilePricingOrder = computed(() => {
  return pricingPlans
})

const popularPlan = computed(() => {
  return pricingPlans.find(p => p.id === '14months')
})

const trustPoints = [
  { text: "Designed for 9th & 10th Students", icon: "school" },
  { text: "Karnataka State Board + CBSE Support", icon: "verified_user" },
  { text: "Kannada & English Medium", icon: "language" },
  { text: "Concept Based Learning", icon: "lightbulb" },
  { text: "Builds Confidence & Communication", icon: "groups" }
]

const stats = [
  { line1: "15,000+", line2: "Videos", icon: "play_circle" },
  { line1: "Expert", line2: "Teachers", icon: "school" },
  { line1: "Concept Based", line2: "Learning", icon: "lightbulb" },
  { line1: "Affordable", line2: "For Everyone", icon: "payments" },
  { line1: "Learn Anytime,", line2: "Anywhere", icon: "devices" }
]

const planChecklist = [
  'All Subjects (K-10)',
  '15,000+ Videos',
  'Live & Recorded Classes',
  'Study Materials & PDFs',
  'Tests & Assessments',
  'Spoken English',
  'Coding',
  'Communication Skills',
  'Creative Learning',
  'Future Skills & More',
  'Progress Tracking'
]

const features = [
  {
    title: "ACADEMICS",
    desc: "Maths, Science, Social\nEnglish, Kannada, Hindi & more",
    icon: "school",
    bg: "#3B82F6",
  },
  {
    title: "ANIMATED VIDEOS",
    desc: "Concepts in easy\n& engaging way",
    icon: "play_circle",
    bg: "#A855F7",
  },
  {
    title: "RECORDED CLASSES",
    desc: "Learn anytime,\nanywhere",
    icon: "videocam",
    bg: "#F97316",
  },
  {
    title: "STUDY MATERIALS",
    desc: "Chapter-wise notes\n& PDFs",
    icon: "description",
    bg: "#10B981",
  },
  {
    title: "TESTS & ASSESSMENTS",
    desc: "Practice, Analyze\n& Improve",
    icon: "check_box", 
    bg: "#EF4444",
  },
  {
    title: "SPOKEN ENGLISH",
    desc: "Basic, Advanced &\nBusiness English",
    icon: "mic",
    bg: "#8B5CF6",
  },
  {
    title: "CODING",
    desc: "From basics to\nreal-world skills",
    icon: "code",
    bg: "#0EA5E9",
  },
  {
    title: "COMMUNICATION",
    desc: "Grammar, Vocabulary\n& Confidence",
    icon: "chat",
    bg: "#14B8A6",
  },
  {
    title: "CREATIVE LEARNING",
    desc: "Music, Guitar,\nDrawing & more",
    icon: "palette",
    bg: "#EAB308",
  },
]

let mediaQueryList = null

const centerMobileCard = () => {
  const container = document.getElementById('mobile-pricing-plans')
  const middleCard = container ? container.children[1] : null
  if (container && middleCard) {
    if (container.clientWidth > 0 && middleCard.offsetWidth > 0) {
      container.style.scrollSnapType = 'none'
      const targetScrollLeft = middleCard.offsetLeft - (container.clientWidth - middleCard.offsetWidth) / 2
      container.scrollLeft = targetScrollLeft
      setTimeout(() => {
        container.style.scrollSnapType = 'x mandatory'
      }, 150)
    } else {
      // Retry in 100ms if layout is still animating/loading
      setTimeout(centerMobileCard, 100)
    }
  }
}

const handleWidthChange = (e) => {
  if (e.matches) {
    setTimeout(centerMobileCard, 50)
    setTimeout(centerMobileCard, 200)
  }
}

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

  const container = document.getElementById('mobile-pricing-plans')
  if (container) {
    const visibilityObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setTimeout(centerMobileCard, 50)
          setTimeout(centerMobileCard, 200)
          setTimeout(centerMobileCard, 500) // extra fallback
        }
      })
    }, { threshold: 0.05 })
    visibilityObserver.observe(container)
  }

  heroPlanObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      isPlanVisible.value = entry.isIntersecting
    })
  }, { threshold: 0 })

  if (heroPlanSection.value) {
    heroPlanObserver.observe(heroPlanSection.value)
  }

  mediaQueryList = window.matchMedia('(max-width: 767px)')
  if (mediaQueryList.addEventListener) {
    mediaQueryList.addEventListener('change', handleWidthChange)
  } else {
    mediaQueryList.addListener(handleWidthChange)
  }

  if (mediaQueryList.matches) {
    setTimeout(centerMobileCard, 100)
    setTimeout(centerMobileCard, 300)
  }
})

onUnmounted(() => {
  if (mediaQueryList) {
    if (mediaQueryList.removeEventListener) {
      mediaQueryList.removeEventListener('change', handleWidthChange)
    } else {
      mediaQueryList.removeListener(handleWidthChange)
    }
  }
  if (heroPlanObserver) {
    heroPlanObserver.disconnect()
  }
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
  height: auto;
  overflow: visible;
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

.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* ===== Mobile Pricing Card Glow Effects ===== */
@keyframes goldPulseMobile {
  0%, 100% {
    box-shadow: 0 0 15px rgba(234, 179, 8, 0.35), 0 0 35px rgba(234, 179, 8, 0.15), inset 0 0 15px rgba(234, 179, 8, 0.06);
    border-color: rgba(234, 179, 8, 0.75);
  }
  50% {
    box-shadow: 0 0 30px rgba(234, 179, 8, 0.7), 0 0 60px rgba(234, 179, 8, 0.35), inset 0 0 25px rgba(234, 179, 8, 0.2);
    border-color: rgba(251, 191, 36, 1);
  }
}

@keyframes purplePulseMobile {
  0%, 100% {
    box-shadow: 0 0 12px rgba(139, 92, 246, 0.25), 0 0 25px rgba(139, 92, 246, 0.1), inset 0 0 12px rgba(139, 92, 246, 0.04);
    border-color: rgba(109, 40, 217, 0.6);
  }
  50% {
    box-shadow: 0 0 24px rgba(139, 92, 246, 0.55), 0 0 45px rgba(139, 92, 246, 0.25), inset 0 0 20px rgba(139, 92, 246, 0.15);
    border-color: rgba(139, 92, 246, 0.95);
  }
}

@keyframes bluePulseMobile {
  0%, 100% {
    box-shadow: 0 0 10px rgba(99, 102, 241, 0.2), 0 0 20px rgba(99, 102, 241, 0.08), inset 0 0 10px rgba(99, 102, 241, 0.03);
    border-color: rgba(61, 43, 137, 0.6);
  }
  50% {
    box-shadow: 0 0 20px rgba(99, 102, 241, 0.5), 0 0 38px rgba(99, 102, 241, 0.2), inset 0 0 18px rgba(99, 102, 241, 0.12);
    border-color: rgba(99, 102, 241, 0.9);
  }
}

.mobile-plan-best {
  animation: goldPulseMobile 3s ease-in-out infinite;
}

.mobile-plan-standard-purple {
  animation: purplePulseMobile 3.5s ease-in-out infinite;
}

.mobile-plan-standard-blue {
  animation: bluePulseMobile 4s ease-in-out infinite;
}

/* Slide up transition */
.slide-up-enter-active,
.slide-up-leave-active {
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease;
}
.slide-up-enter-from {
  transform: translateY(100px);
  opacity: 0;
}
.slide-up-leave-to {
  transform: translateY(100px);
  opacity: 0;
}

.fixed-bottom-card {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 100;
  transition: transform 0.35s ease, opacity 0.35s ease;
}

.fixed-bottom-card.is-hidden {
  transform: translateY(100%);
  opacity: 0;
  pointer-events: none;
}
</style>

