<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useThemeStore } from '../../stores/theme'
import { useSubscriptionStore } from '../../stores/subscription'
import { useAuthStore } from '../../stores/auth'

const themeStore = useThemeStore()
const subscriptionStore = useSubscriptionStore()
const authStore = useAuthStore()

const isDropdownOpen = ref(false)
const isMobileMenuOpen = ref(false)
const boards = ['Karnataka', 'CBSE']

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

// Close dropdown when clicking outside
const closeDropdown = (e) => {
  if (!e.target.closest('.board-dropdown-container')) {
    isDropdownOpen.value = false
  }
  if (!e.target.closest('.mobile-menu-container') && !e.target.closest('.hamburger-btn')) {
    isMobileMenuOpen.value = false
  }
}

const scrollToPlans = () => {
  isDropdownOpen.value = false
  isMobileMenuOpen.value = false
  subscriptionStore.handlePlanSelect('14months')
}

onMounted(() => {
  window.addEventListener('click', closeDropdown)
})

onUnmounted(() => {
  window.removeEventListener('click', closeDropdown)
})
</script>

<template>
  <!-- Desktop Header -->
  <header class="hidden md:flex h-[52px] min-h-[52px] px-6 items-center bg-transparent z-50">
    <div class="flex items-center w-full relative">
      <!-- Left: Logo -->
      <div class="flex-1 flex items-center gap-2">
        <div class="h-9 flex items-center">
          <img 
            :src="themeStore.theme === 'dark' ? '/logo.webp' : '/light-logo.webp'" 
            alt="Vistas Learning" 
            width="108"
            height="36"
            class="h-full w-auto object-contain transition-opacity duration-300" 
          />
        </div>
        <!-- Active Status Pill -->
        <div 
          v-if="authStore.isVerified"
          @click="authStore.logout(); subscriptionStore.logout()"
          class="flex items-center gap-2 pl-1 pr-2 py-1 bg-[var(--bg-secondary)] border border-[var(--border-light)] rounded-full cursor-pointer hover:border-[#8B5CF6]/50 transition-all shadow-sm group"
          title="Click to logout (for testing)"
        >
          <img :src="`https://api.dicebear.com/7.x/avataaars/svg?seed=${authStore.user?.fullName || 'User'}`" alt="Avatar" class="w-7 h-7 rounded-full bg-white/10" />
          <span class="text-[12px] font-bold text-[var(--text-primary)] max-w-[100px] truncate">{{ authStore.user?.fullName || 'User' }}</span>
          <div class="flex items-center gap-1 px-1.5 py-0.5 bg-green-500/10 border border-green-500/20 rounded-full group-hover:bg-red-500/10 group-hover:border-red-500/20 transition-all">
            <div class="w-1.5 h-1.5 bg-green-500 group-hover:bg-red-500 rounded-full animate-pulse"></div>
            <span class="text-[8px] font-black uppercase tracking-wider text-green-500 group-hover:text-red-500">Active</span>
          </div>
        </div>
        <div 
          v-if="subscriptionStore.user?.isSubscribed"
          class="bg-gradient-to-r from-amber-400 to-amber-600 text-black px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-tighter"
        >
          PREMIUM
        </div>
      </div>

      <!-- Center: Badges (Mathematically Centered) - Hidden on Mobile -->
      <div class="hidden md:flex items-center justify-center gap-3 text-center">
        <div class="flux-pill !bg-[var(--bg-secondary)] !border-[var(--border-light)] !text-[var(--text-primary)] shadow-xl !py-1 !px-4 !text-[9px] !rounded-full text-center flex items-center justify-center whitespace-nowrap">
           FOR <span class="text-[var(--accent-purple)] font-black ml-1 mr-1">9th &amp; 10th</span> STUDENTS
        </div>
        <div class="flux-pill !bg-[var(--bg-secondary)] !border-[var(--border-light)] !text-[var(--accent-purple)] uppercase tracking-widest !text-[9px] font-black shadow-xl !py-1 !px-4 !rounded-full text-center flex items-center justify-center whitespace-nowrap">
           ACADEMICS &amp; FUTURE SKILLS
        </div>
      </div>

      <!-- Right: Chips & Toggle -->
      <div class="flex-1 flex items-center justify-end gap-2 sm:gap-3 mobile-menu-container">
        


        <!-- Desktop Only Items -->
        <div class="hidden md:flex items-center gap-3">
          <!-- Theme Toggle -->
          <button 
            @click="themeStore.toggleTheme"
            aria-label="Toggle theme"
            class="w-8 h-8 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-light)] flex items-center justify-center text-[var(--text-primary)] hover:scale-110 transition-transform"
          >
            <span class="material-symbols-outlined text-[18px]">
              {{ themeStore.theme === 'dark' ? 'light_mode' : 'dark_mode' }}
            </span>
          </button>

          <button 
            @click="scrollToPlans"
            class="bg-[#8B5CF6] text-white px-4 py-1.5 rounded-[8px] text-[10px] font-black uppercase tracking-tight shadow-lg hover:brightness-110 active:scale-95 transition-all"
          >
            Get Started
          </button>

          <!-- Modern Board Dropdown -->
          <div class="relative board-dropdown-container">
            <button 
              @click.stop="isDropdownOpen = !isDropdownOpen"
              aria-label="Select board or syllabus"
              class="flex items-center gap-2 bg-[#8B5CF6] text-white px-4 py-1.5 rounded-[8px] text-[10px] font-black uppercase tracking-tight transition-all duration-300 shadow-lg hover:brightness-110 active:scale-95"
            >
              <span class="material-symbols-outlined text-[14px]">school</span>
              <span>Board / Syllabus</span>
              <span 
                class="material-symbols-outlined text-[14px] transition-transform duration-300"
                :class="{ 'rotate-180': isDropdownOpen }"
              >
                expand_more
              </span>
            </button>

            <!-- Dropdown Menu -->
            <Transition name="dropdown">
              <div 
                v-if="isDropdownOpen"
                class="absolute top-full right-0 mt-2 w-40 bg-[var(--bg-card)] border border-[var(--border-light)] rounded-xl shadow-2xl overflow-hidden z-[100] backdrop-blur-xl"
              >
                <div class="p-1.5 flex flex-col gap-1">
                  <div 
                    v-for="board in boards" 
                    :key="board"
                    @click="scrollToPlans"
                    class="flex items-center justify-between w-full px-3 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest text-[var(--text-primary)] hover:bg-[var(--accent-purple)]/10 transition-all duration-200 text-left cursor-pointer"
                  >
                    {{ board }}
                    <span class="material-symbols-outlined text-[14px] text-[var(--accent-purple)]">verified</span>
                  </div>
                </div>
              </div>
            </Transition>
          </div>
        </div>

        <!-- Mobile Hamburger Menu Button -->
        <button 
          @click="toggleMobileMenu"
          aria-label="Open menu" 
          class="md:hidden flex items-center justify-center w-10 h-8 rounded-lg border border-[var(--text-primary)]/20 hover:bg-[var(--text-primary)]/5 active:scale-95 transition-all text-[var(--text-primary)]"
        >
          <span class="material-symbols-outlined text-[24px]">
            {{ isMobileMenuOpen ? 'close' : 'menu' }}
          </span>
        </button>
      </div>
    </div>

    <!-- Mobile Menu Drawer Dropdown -->
    <Transition name="dropdown">
      <div 
        v-if="isMobileMenuOpen"
        class="md:hidden absolute top-[52px] left-0 right-0 mx-4 mt-1.5 p-4 bg-[var(--bg-card)] border border-[var(--border-light)] rounded-2xl shadow-2xl flex flex-col gap-3 backdrop-blur-xl z-50 text-[var(--text-primary)]"
      >
        <!-- Syllabus options -->
        <div class="flex flex-col gap-1.5 pb-2 border-b border-[var(--border-light)]">
          <span class="text-[9px] font-black text-[var(--accent-purple)] uppercase tracking-wider pl-1">Syllabus / Board</span>
          <div class="flex gap-2">
            <button 
              v-for="board in boards" 
              :key="board"
              @click="scrollToPlans(); isMobileMenuOpen = false"
              class="flex-1 py-2 px-3 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-light)] text-[10px] font-bold text-[var(--text-primary)] uppercase flex items-center justify-between"
            >
              {{ board }}
              <span class="material-symbols-outlined text-[13px] text-[var(--accent-purple)]">verified</span>
            </button>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="flex flex-col gap-2">


          <div class="flex gap-2">
            <!-- Theme Switcher -->
            <button 
              @click="themeStore.toggleTheme(); isMobileMenuOpen = false"
              class="flex-1 py-2 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-light)] flex items-center justify-center gap-2 text-[10px] font-black uppercase text-[var(--text-primary)]"
            >
              <span class="material-symbols-outlined text-[14px]">
                {{ themeStore.theme === 'dark' ? 'light_mode' : 'dark_mode' }}
              </span>
              Theme: {{ themeStore.theme === 'dark' ? 'Light' : 'Dark' }}
            </button>

            <!-- Get Started -->
            <button 
              @click="scrollToPlans(); isMobileMenuOpen = false"
              class="flex-1 bg-[#8B5CF6] text-white py-2 rounded-xl text-[10px] font-black uppercase tracking-tight shadow-md flex items-center justify-center"
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </header>

  <!-- Mobile Header -->
  <header class="absolute top-0 left-0 w-full flex md:hidden items-center justify-between px-4 pt-4 pb-2 z-50 bg-transparent">
    <!-- Logo & Active Status -->
    <div class="flex items-center gap-2 relative z-10">
      <div class="h-9 flex items-center">
        <img 
          :src="themeStore.theme === 'dark' ? '/logo.webp' : '/light-logo.webp'" 
          alt="Vistas Learning" 
          width="108"
          height="36"
          class="h-full w-auto object-contain transition-opacity duration-300" 
        />
      </div>
      <!-- Active Status Pill -->
      <div 
        v-if="authStore.isVerified"
        class="flex items-center gap-2 pl-1 pr-2 py-1 bg-[var(--bg-secondary)] border border-[var(--border-light)] rounded-full shadow-sm"
      >
        <img :src="`https://api.dicebear.com/7.x/avataaars/svg?seed=${authStore.user?.fullName || 'User'}`" alt="Avatar" class="w-6 h-6 rounded-full bg-white/10" />
        <span class="text-[11px] font-bold text-[var(--text-primary)] max-w-[80px] truncate">{{ authStore.user?.fullName || 'User' }}</span>
        <div class="flex items-center gap-1 px-1.5 py-0.5 bg-green-500/10 border border-green-500/20 rounded-full">
          <div class="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
          <span class="text-[8px] font-black uppercase tracking-wider text-green-500">Active</span>
        </div>
      </div>
    </div>

    <!-- Hamburger Button -->
    <button 
      @click.stop="isMobileMenuOpen = !isMobileMenuOpen"
      class="flex items-center justify-center w-10 h-10 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-light)] text-[var(--text-primary)] transition-transform active:scale-95 relative z-10 shadow-lg"
    >
      <span class="material-symbols-outlined text-[24px]">{{ isMobileMenuOpen ? 'close' : 'menu' }}</span>
    </button>

    <!-- Full Mobile Dropdown Menu -->
    <Transition name="dropdown">
      <div 
        v-if="isMobileMenuOpen"
        class="absolute top-full left-4 right-4 mt-2 bg-[var(--bg-card)] border border-[var(--border-light)] rounded-[16px] shadow-2xl overflow-hidden z-[100] backdrop-blur-xl flex flex-col p-4 gap-4"
      >
        <!-- Badges -->
        <div class="flex flex-col gap-2 w-full">
          <div class="flux-pill !bg-[var(--bg-secondary)] !border-[var(--border-light)] !text-[var(--text-primary)] shadow-sm !py-2 !px-4 !text-[10px] !rounded-full text-center flex items-center justify-center whitespace-nowrap">
             FOR <span class="text-[var(--accent-purple)] font-black ml-1 mr-1">9th &amp; 10th</span> STUDENTS
          </div>
          <div class="flux-pill !bg-[var(--bg-secondary)] !border-[var(--border-light)] !text-[var(--accent-purple)] uppercase tracking-widest !text-[10px] font-black shadow-sm !py-2 !px-4 !rounded-full text-center flex items-center justify-center whitespace-nowrap">
             ACADEMICS &amp; FUTURE SKILLS
          </div>
        </div>

        <hr class="border-[var(--border-light)] opacity-50" />

        <!-- Theme Toggle -->
        <div class="flex items-center justify-between w-full px-1">
          <span class="text-[12px] font-bold uppercase tracking-widest text-[var(--text-primary)]">Theme</span>
          <button 
            @click="themeStore.toggleTheme"
            aria-label="Toggle theme"
            class="w-8 h-8 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-light)] flex items-center justify-center text-[var(--text-primary)] transition-transform active:scale-90"
          >
            <span class="material-symbols-outlined text-[18px]">
              {{ themeStore.theme === 'dark' ? 'light_mode' : 'dark_mode' }}
            </span>
          </button>
        </div>

        <!-- Board / Syllabus -->
        <div class="flex flex-col gap-2 w-full px-1">
          <span class="text-[12px] font-bold uppercase tracking-widest text-[var(--text-primary)]">Board / Syllabus</span>
          <div class="grid grid-cols-2 gap-2">
            <button 
              v-for="board in boards" 
              :key="board"
              @click="scrollToPlans"
              class="bg-[var(--bg-secondary)] border border-[var(--border-light)] text-[var(--text-primary)] px-3 py-2.5 rounded-lg text-[10px] font-bold uppercase tracking-widest text-center hover:bg-[var(--accent-purple)]/10 transition-all"
            >
              {{ board }}
            </button>
          </div>
        </div>

        <hr class="border-[var(--border-light)] opacity-50" />

        <!-- Action Buttons -->
        <div class="flex flex-col gap-2 w-full">

          
          <button 
            @click="scrollToPlans"
            class="w-full bg-[#8B5CF6] text-white px-4 py-3.5 rounded-xl text-[12px] font-black uppercase tracking-tight shadow-lg hover:brightness-110 transition-all text-center"
          >
            Get Started
          </button>
        </div>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-10px) scale(0.95);
}

/* Glassmorphism subtle glow */
.board-dropdown-container:hover button {
  border-color: rgba(168, 85, 247, 0.4);
}

@media (max-width: 768px) {
  header {
    padding-left: 0.75rem !important;
    padding-right: 0.75rem !important;
  }
  .flex-1.flex.items-center.justify-end.gap-3 {
    gap: 0.5rem !important;
  }
}
</style>
