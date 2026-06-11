<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useSubscriptionStore } from '../../stores/subscription'
import { useThemeStore } from '../../stores/theme'

const props = defineProps({
  plan: {
    type: Object,
    required: true
  }
})

const subscriptionStore = useSubscriptionStore()
const themeStore = useThemeStore()

const isBestValue = (id) => id === '14months'
const isSelected = computed(() => subscriptionStore.selectedPlan === props.plan.id)

const isMobile = ref(false)
const isExpanded = ref(false)

const checkMobile = () => {
  isMobile.value = window.innerWidth < 768
}

onMounted(() => {
  checkMobile()
  window.addEventListener('resize', checkMobile)
})

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile)
})

const handleClick = () => {
  subscriptionStore.handlePlanSelect(props.plan.id)
}
</script>

<template>
  <div 
    :id="'plan-' + plan.id"
    :class="[
      'pricing-plan-card relative flex flex-col rounded-[16px] md:rounded-[20px] border h-full transition-all duration-300 shadow-xl group/card bg-[var(--bg-card)] w-full mx-auto',
      isBestValue(plan.id) 
        ? 'best-value-card border-[#FBBF24] border-[1.5px] md:border-[2.5px] shadow-[0_8px_30px_rgba(245,166,35,0.1)]' 
        : 'border-[rgba(139,92,246,0.25)] md:border-[var(--border-light)] hover:border-[#7B2FBE]/40 shadow-[0_8px_30px_rgba(0,0,0,0.05)]'
    ]"
    :style="{
      background: themeStore.theme === 'dark' 
        ? (isBestValue(plan.id) ? 'rgba(30, 20, 50, 0.6)' : 'rgba(20, 10, 40, 0.45)')
        : '#ffffff'
    }"
  >
    <!-- Best Value Badge — outside overflow-hidden container so it's always fully visible -->
    <div 
      v-if="isBestValue(plan.id)" 
      class="absolute -top-4 left-1/2 -translate-x-1/2 z-30 whitespace-nowrap"
    >
      <span class="best-value-pill inline-flex items-center gap-1 bg-gradient-to-r from-amber-500 via-[#FBBF24] to-amber-500 text-black text-[9px] md:text-[11px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-amber-200/50">
        ⭐ BEST VALUE ⭐
      </span>
    </div>
    <!-- Top Section (Price & CTA) -->
    <div class="flex flex-col p-4 pb-3 md:p-2.5 md:pb-2 shrink-0 relative rounded-t-[16px] md:rounded-t-[20px] overflow-hidden text-center">
      <!-- Background Gradients -->
      <div 
        v-if="!isBestValue(plan.id)" 
        class="price-overlay absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-[#7B2FBE]/20 via-[#7B2FBE]/3 to-transparent pointer-events-none"
      ></div>
      <div 
        v-if="isBestValue(plan.id)" 
        class="price-overlay absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-[#F5A623]/25 via-[#F5A623]/3 to-transparent pointer-events-none"
      ></div>

      <!-- Best Value top space placeholder so content doesn't overlap the floating badge -->
      <div v-if="isBestValue(plan.id)" class="h-2 shrink-0"></div>

      <!-- Plan Name -->
      <div class="plan-name-wrapper flex flex-col items-center mb-1.5 md:mb-0.5 mt-1 relative z-10">
        <h4 
          :class="[
            'text-[9px] md:text-[11px] font-black tracking-widest uppercase',
            isBestValue(plan.id) ? 'text-[#FBBF24]' : 'text-[#A855F7] md:text-[var(--text-primary)]'
          ]"
        >
          {{ plan.durationName }} Plan
        </h4>
      </div>

      <!-- Price -->
      <div class="flex items-center justify-center gap-0.5 mb-3 md:mb-1 relative z-10">
        <span 
          :class="[
            'text-[22px] md:text-[30px] font-black leading-none tracking-tighter',
            themeStore.theme === 'dark'
              ? (isBestValue(plan.id) ? 'text-[#FBBF24]' : 'text-white')
              : (isBestValue(plan.id) ? 'text-[#D97706]' : 'text-[var(--text-primary)]')
          ]"
        >
          {{ plan.price }}
        </span>
      </div>
      
      <!-- Subscribe Button (Solid Gold for Best Value) -->
      <button 
        @click="handleClick"
        :class="[
          'cta-button w-full py-2.5 md:py-2 text-[8px] md:text-[9.5px] font-black tracking-widest transition-all duration-300 relative z-10 border border-transparent shadow-lg rounded-full overflow-hidden',
          !isBestValue(plan.id) ? 'bg-[#8B5CF6] text-white hover:bg-[#7c4ee6]' : 'bg-[#FBBF24] text-black hover:bg-[#f5b315]'
        ]"
      >
        SUBSCRIBE NOW
        <!-- Shine Animation Overlay -->
        <span class="button-shine-effect absolute inset-0 w-full h-full pointer-events-none"></span>
      </button>
    </div>

    <!-- Bottom Section (Features) -->
    <div class="flex flex-col flex-grow min-h-0 p-4 pt-3 pb-5 md:p-2.5 md:pt-1 md:pb-3">
      <ul class="grid grid-cols-2 gap-x-3 gap-y-2.5 md:gap-x-4 md:gap-y-1.5">
        <li 
          v-for="(feature, idx) in plan.features" 
          :key="idx" 
          class="flex items-center gap-1.5 md:gap-2"
        >
          <div 
            v-if="feature.included"
            class="w-3.5 h-3.5 md:w-4.5 md:h-4.5 rounded-full bg-green-500/10 flex items-center justify-center shrink-0 border border-green-500/20"
          >
            <span class="material-symbols-outlined text-[8px] md:text-[10px] font-bold text-green-500">
              check
            </span>
          </div>
          <div 
            v-else
            class="w-3.5 h-3.5 md:w-4.5 md:h-4.5 rounded-full bg-red-500/10 flex items-center justify-center shrink-0 border border-red-500/20"
          >
            <span class="material-symbols-outlined text-[8px] md:text-[10px] font-bold text-red-500">
              close
            </span>
          </div>
          <span 
            :class="[
              'text-[8px] md:text-[9.5px] font-bold leading-none truncate',
              themeStore.theme === 'dark'
                ? (feature.included ? 'text-white/90' : 'text-red-400/80')
                : (feature.included ? 'text-[var(--text-primary)]' : 'text-red-500/90')
            ]"
          >
            {{ feature.text }}
          </span>
        </li>
      </ul>
    </div>
  </div>
</template>



<style scoped>
@keyframes goldPulseMobile {
  0%, 100% {
    filter: drop-shadow(0 0 8px rgba(245, 166, 35, 0.25));
  }
  50% {
    filter: drop-shadow(0 0 20px rgba(245, 166, 35, 0.65));
  }
}

@keyframes bestValueGlow {
  0%, 100% {
    box-shadow: 0 0 10px rgba(245, 166, 35, 0.5), 0 0 20px rgba(245, 166, 35, 0.2);
    transform: scale(1);
  }
  50% {
    box-shadow: 0 0 22px rgba(245, 166, 35, 0.9), 0 0 40px rgba(245, 166, 35, 0.4);
    transform: scale(1.06);
  }
}

.best-value-pill {
  animation: bestValueGlow 2s ease-in-out infinite;
  transform-origin: center;
}

@keyframes buttonShineAnimation {
  0% { transform: translateX(-100%) skewX(-15deg); }
  50% { transform: translateX(100%) skewX(-15deg); }
  100% { transform: translateX(100%) skewX(-15deg); }
}

.button-shine-effect {
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.25),
    transparent
  );
  transform: translateX(-100%) skewX(-15deg);
}

.cta-button:hover .button-shine-effect {
  animation: buttonShineAnimation 1.5s infinite;
}

.pricing-plan-card {
  will-change: transform;
  transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275),
              box-shadow 0.4s ease,
              background-color 0.3s ease !important;
}

/* Hover Lift & Glow for standard plans */
.pricing-plan-card:hover {
  transform: translateY(-6px) scale(1.005) !important;
  border-color: rgba(168, 85, 247, 0.5) !important;
  box-shadow: 0 20px 40px -5px rgba(124, 58, 237, 0.22), 
              0 8px 16px -8px rgba(124, 58, 237, 0.15) !important;
}

/* Hover Lift & Glow for Best Value plan */
.pricing-plan-card.best-value-card:hover {
  transform: translateY(-6px) scale(1.005) !important;
  border-color: #F5A623 !important;
  box-shadow: 0 20px 50px -5px rgba(245, 166, 35, 0.32), 
              0 10px 20px -8px rgba(245, 166, 35, 0.22), 
              inset 0 0 20px rgba(245,166,35,0.15) !important;
}

/* Scale price backgrounds on hover */
.pricing-plan-card .price-overlay {
  transition: opacity 0.4s ease, transform 0.4s ease;
}
.pricing-plan-card:hover .price-overlay {
  transform: scale(1.06);
  opacity: 0.9;
}

/* Scale CTA buttons on hover */
.pricing-plan-card button {
  transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), 
              box-shadow 0.3s ease, 
              filter 0.3s ease !important;
}
.pricing-plan-card:hover button {
  transform: scale(1.04) !important;
  box-shadow: 0 8px 24px rgba(139, 92, 246, 0.4) !important;
}
.pricing-plan-card.best-value-card:hover button {
  box-shadow: 0 8px 24px rgba(245, 166, 35, 0.45) !important;
}

/* Animate checkmarks on hover */
.pricing-plan-card ul li span.material-symbols-outlined {
  transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), color 0.3s ease;
}
.pricing-plan-card:hover ul li span.material-symbols-outlined {
  transform: scale(1.2) rotate(4deg);
}


@media (max-width: 768px) {
  /* Tap scale effect for cards on mobile */
  .pricing-plan-card:active {
    transform: scale(0.97) !important;
    transition: transform 0.1s ease !important;
  }

  /* Automatically animate shine on mobile buttons periodically */
  .button-shine-effect {
    animation: buttonShineAnimation 3s infinite ease-in-out;
  }

  /* Best Value card pulse glow on mobile — uses GPU-composited filter */
  .pricing-plan-card.best-value-card,
  .pricing-plan-card.selected-card-best {
    animation: goldPulseMobile 3s infinite ease-in-out;
    border-color: #F5A623;
  }

  /* Standard card selected glow on mobile */
  .pricing-plan-card.selected-card-standard {
    box-shadow: 0 0 25px rgba(168, 85, 247, 0.4), inset 0 0 15px rgba(168, 85, 247, 0.1) !important;
  }

  /* Purple border for standard cards on mobile */
  .pricing-plan-card:not(.best-value-card):not(.selected-card-standard) {
    border-color: rgba(139, 92, 246, 0.45) !important;
  }
}
</style>
