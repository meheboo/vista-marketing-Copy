<template>
  <div class="relative w-full max-w-[1300px] mx-auto pt-8 md:pt-10 pb-10 md:pb-8 px-4 md:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-8 z-10 overflow-hidden md:overflow-visible">

    <!-- LEFT: Main Text & Features -->
    <div class="w-full md:w-[45%] flex flex-col gap-4 relative z-10 mt-6 md:mt-4">
      <div class="flex flex-col gap-2 items-start">
        <h1 class="text-[#002e5c] text-4xl md:text-[44px] font-bold leading-none md:leading-[0.95] tracking-tight">
          Give Your Child<br/>
          <span class="text-[#0096c7] text-5xl md:text-[64px] font-black tracking-normal">The Best</span><br/>
          Learning Experience
        </h1>
        <div class="w-40 h-[3px] bg-[#f08a00] rounded-full mt-1 mb-1"></div>
        <div class="mt-2 inline-flex">
          <span class="bg-[#004a8b] text-white text-[13px] font-bold px-7 py-2.5 rounded-full shadow-md tracking-wide">
            Karnataka State Board
          </span>
        </div>
      </div>
      
      <!-- Feature Grid Card -->
      <div class="flex flex-col md:flex-row mt-4 md:mt-6 bg-white rounded-[24px] shadow-xl border border-gray-100 p-2 md:p-3 overflow-visible w-full relative z-30 divide-y md:divide-y-0 md:divide-x divide-[#8B4513]/30">
        <!-- Feature 1 -->
        <div class="flex flex-row md:flex-col items-center md:items-center text-left md:text-center w-full md:flex-1 shrink-0 py-2 md:py-1 px-2 md:px-2 gap-3 md:gap-1.5">
          <div class="w-[36px] h-[36px] md:w-[42px] md:h-[42px] rounded-[10px] md:rounded-[12px] bg-[#4a148c] flex flex-col items-center justify-center text-white shadow-md shrink-0">
            <span class="material-symbols-outlined text-[14px] md:text-[20px] font-black leading-none">sensors</span>
            <span class="text-[6px] md:text-[8px] font-bold tracking-wider leading-none mt-0.5">LIVE</span>
          </div>
          <div class="flex flex-col items-start md:items-center justify-center shrink-0 w-[calc(100%-52px)] md:w-full">
            <p class="font-bold text-[13px] md:text-[11px] leading-tight text-[#4a148c] uppercase tracking-tight">Live Classes</p>
            <p class="text-[10px] md:text-[8px] leading-[1.1] text-[#002e5c]/70 mt-0.5 max-w-[200px] md:max-w-none">Learn from expert teachers in real-time</p>
          </div>
        </div>
        <!-- Feature 2 -->
        <div class="flex flex-row md:flex-col items-center md:items-center text-left md:text-center w-full md:flex-1 shrink-0 py-2 md:py-1 px-2 md:px-2 gap-3 md:gap-1.5">
          <div class="w-[36px] h-[36px] md:w-[42px] md:h-[42px] rounded-[10px] md:rounded-[12px] bg-[#f08a00] flex items-center justify-center text-white shadow-md shrink-0">
            <span class="material-symbols-outlined text-[18px] md:text-[24px] font-black">slideshow</span>
          </div>
          <div class="flex flex-col items-start md:items-center justify-center shrink-0 w-[calc(100%-52px)] md:w-full">
            <p class="font-bold text-[13px] md:text-[11px] leading-tight text-[#f08a00] uppercase tracking-tight">Animated Lessons</p>
            <p class="text-[10px] md:text-[8px] leading-[1.1] text-[#002e5c]/70 mt-0.5 max-w-[200px] md:max-w-none">Concepts explained with fun & easy animations</p>
          </div>
        </div>
        <!-- Feature 3 -->
        <div class="flex flex-row md:flex-col items-center md:items-center text-left md:text-center w-full md:flex-1 shrink-0 py-2 md:py-1 px-2 md:px-2 gap-3 md:gap-1.5">
          <div class="w-[36px] h-[36px] md:w-[42px] md:h-[42px] rounded-[10px] md:rounded-[12px] bg-[#1565c0] flex items-center justify-center text-white shadow-md shrink-0">
            <span class="material-symbols-outlined text-[18px] md:text-[24px] font-black">library_books</span>
          </div>
          <div class="flex flex-col items-start md:items-center justify-center shrink-0 w-[calc(100%-52px)] md:w-full">
            <p class="font-bold text-[13px] md:text-[11px] leading-tight text-[#1565c0] uppercase tracking-tight">All Six Subjects</p>
            <p class="text-[10px] md:text-[8px] leading-[1.1] text-[#002e5c]/70 mt-0.5 max-w-[200px] md:max-w-none">Maths, Science, Social Science, English, Kannada & Hindi</p>
          </div>
        </div>
        <!-- Feature 4 -->
        <div class="flex flex-row md:flex-col items-center md:items-center text-left md:text-center w-full md:flex-1 shrink-0 py-2 md:py-1 px-2 md:px-2 gap-3 md:gap-1.5">
          <div class="w-[36px] h-[36px] md:w-[42px] md:h-[42px] rounded-[10px] md:rounded-[12px] bg-[#2e7d32] flex items-center justify-center text-white shadow-md shrink-0">
            <span class="material-symbols-outlined text-[18px] md:text-[24px] font-black">fact_check</span>
          </div>
          <div class="flex flex-col items-start md:items-center justify-center shrink-0 w-[calc(100%-52px)] md:w-full">
            <p class="font-bold text-[13px] md:text-[11px] leading-tight text-[#2e7d32] uppercase tracking-tight">Tests</p>
            <p class="text-[10px] md:text-[8px] leading-[1.1] text-[#002e5c]/70 mt-0.5 max-w-[200px] md:max-w-none">Chapter-wise & full syllabus tests to track progress</p>
          </div>
        </div>
        <!-- Feature 5 -->
        <div class="flex flex-row md:flex-col items-center md:items-center text-left md:text-center w-full md:flex-1 shrink-0 py-2 md:py-1 px-2 md:px-2 gap-3 md:gap-1.5">
          <div class="w-[36px] h-[36px] md:w-[42px] md:h-[42px] rounded-[10px] md:rounded-[12px] bg-[#c2185b] flex items-center justify-center text-white shadow-md shrink-0">
            <span class="material-symbols-outlined text-[18px] md:text-[24px] font-black">description</span>
          </div>
          <div class="flex flex-col items-start md:items-center justify-center shrink-0 w-[calc(100%-52px)] md:w-full">
            <p class="font-bold text-[13px] md:text-[11px] leading-tight text-[#c2185b] uppercase tracking-tight">Study Notes</p>
            <p class="text-[10px] md:text-[8px] leading-[1.1] text-[#002e5c]/70 mt-0.5 max-w-[200px] md:max-w-none">Easy to understand notes for quick revision</p>
          </div>
        </div>
      </div>
    </div>

    <!-- CENTER: Image -->
    <div class="absolute right-0 top-[260px] w-[55%] flex justify-end items-end h-[400px] z-20 md:relative md:top-0 md:w-[35%] md:justify-center md:items-end md:h-[400px]">
      <img :src="'/hero-image.png'" alt="Mother and Child" class="max-h-full object-contain object-right md:object-center z-20" />
    </div>

    <!-- RIGHT: Stats & Form (Unified Box) -->
    <div class="w-full md:w-[32%] bg-white rounded-[24px] shadow-2xl p-6 flex flex-col gap-8 relative z-20 border border-gray-100">
      <!-- Stats -->
      <div class="flex gap-3">
        <div class="flex-1 bg-gray-50 rounded-xl p-3 flex gap-2 items-center">
          <div class="w-[36px] h-[36px] rounded-full bg-[#004a8b] text-white flex items-center justify-center shrink-0">
            <span class="material-symbols-outlined text-[20px]">school</span>
          </div>
          <div class="flex flex-col">
            <h4 class="text-[#002e5c] text-[13px] font-black leading-tight">19+<br/>Courses</h4>
            <p class="text-[7px] text-gray-500 leading-tight mt-0.5">Designed to build<br/>concepts & skills</p>
          </div>
        </div>
        <div class="flex-1 bg-gray-50 rounded-xl p-3 flex gap-2 items-center">
          <div class="w-[36px] h-[36px] rounded-full bg-[#e11d48] text-white flex items-center justify-center shrink-0">
            <span class="material-symbols-outlined text-[20px]">video_library</span>
          </div>
          <div class="flex flex-col">
            <h4 class="text-[#002e5c] text-[13px] font-black leading-tight">15,000+<br/>Video Library</h4>
            <p class="text-[7px] text-gray-500 leading-tight mt-0.5">Huge collection of videos<br/>for better learning</p>
          </div>
        </div>
      </div>

      <!-- Signup Form -->
      <div class="flex flex-col items-center relative">
        <h3 class="text-[#004a8b] text-[15px] font-black text-center mb-6 z-10">
          Three Simple Steps to <span class="text-[#f08a00]">Get Started</span>
        </h3>
        
        <!-- Steps Graphic -->
        <div class="flex justify-between relative w-full px-2 md:px-6">
          <!-- Step 1 -->
          <div class="flex flex-col items-center gap-3 relative z-10 w-1/3">
            <div class="relative w-[48px] h-[48px] md:w-[56px] md:h-[56px] rounded-full border-[1.5px] border-gray-300 flex items-center justify-center bg-white z-10">
              <div class="absolute -top-[10px] left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-[#9c27b0] text-white flex items-center justify-center text-[10px] font-bold border-2 border-white shadow-sm">1</div>
              <span class="material-symbols-outlined text-gray-700 text-[20px] md:text-[24px]">phone_iphone</span>
            </div>
            <div class="text-center">
              <h5 class="text-[9px] md:text-[10px] font-black text-[#002e5c] leading-tight">Enter Mobile Number</h5>
              <p class="text-[8px] text-gray-500 mt-1 leading-tight">Enter your mobile<br/>number to sign up</p>
            </div>
          </div>
          <!-- Step 2 -->
          <div class="flex flex-col items-center gap-3 relative z-10 w-1/3">
            <div class="relative w-[48px] h-[48px] md:w-[56px] md:h-[56px] rounded-full border-[1.5px] border-gray-300 flex items-center justify-center bg-white z-10">
              <div class="absolute -top-[10px] left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-[#0060aa] text-white flex items-center justify-center text-[10px] font-bold border-2 border-white shadow-sm">2</div>
              <span class="material-symbols-outlined text-gray-700 text-[20px] md:text-[24px]">search</span>
            </div>
            <div class="text-center">
              <h5 class="text-[9px] md:text-[10px] font-black text-[#002e5c] leading-tight">Explore & Learn</h5>
              <p class="text-[8px] text-gray-500 mt-1 leading-tight">Check features, explore<br/>videos and all</p>
            </div>
          </div>
          <!-- Step 3 -->
          <div class="flex flex-col items-center gap-3 relative z-10 w-1/3">
            <div class="relative w-[48px] h-[48px] md:w-[56px] md:h-[56px] rounded-full border-[1.5px] border-gray-300 flex items-center justify-center bg-white z-10">
              <div class="absolute -top-[10px] left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-[#f08a00] text-white flex items-center justify-center text-[10px] font-bold border-2 border-white shadow-sm">3</div>
              <span class="material-symbols-outlined text-gray-700 text-[20px] md:text-[24px]">shield_lock</span>
            </div>
            <div class="text-center">
              <h5 class="text-[9px] md:text-[10px] font-black text-[#002e5c] leading-tight">Secure Payment</h5>
              <p class="text-[8px] text-gray-500 mt-1 leading-tight">Make a secure payment<br/>and start using</p>
            </div>
          </div>
          
          <!-- Connecting Line -->
          <div class="absolute top-[24px] md:top-[28px] left-[16%] right-[16%] h-[1px] border-t-[1.5px] border-dashed border-gray-300 z-0"></div>
        </div>

        <!-- Input & Button -->
        <div class="w-full flex flex-col gap-3 z-10">
          <div class="flex rounded-lg border border-gray-300 overflow-hidden shadow-sm h-11">
            <div class="bg-gray-50 px-3 flex items-center justify-center border-r border-gray-300 text-sm font-semibold text-gray-700">
              +91
            </div>
            <input 
              v-model="mobileInput"
              @keypress="e => { if (!/[0-9]/.test(e.key)) e.preventDefault(); }"
              type="tel" 
              maxlength="10"
              placeholder="Enter Mobile Number" 
              class="flex-1 px-3 outline-none text-sm text-gray-800" 
            />
          </div>
          
          <button 
            @click="handleContinue"
            :disabled="store.loading"
            class="w-full bg-[#004a8b] hover:bg-[#003666] text-white font-bold tracking-wider rounded-lg h-11 transition-colors duration-200 flex items-center justify-center gap-2 text-[14px] disabled:opacity-70"
          >
            <span v-if="store.loading" class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            {{ store.loading ? 'SENDING...' : 'CONTINUE' }}
          </button>
          <p v-if="localError || store.error" class="text-red-500 text-[10px] text-center font-bold">{{ localError || store.error }}</p>
          
          <div class="flex items-center justify-center gap-1 text-[9px] font-semibold text-gray-500 mt-1">
            <span class="material-symbols-outlined text-[12px] text-green-600">lock</span>
            No Spam | 100% Secure
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useSubscriptionStore } from '../../stores/subscription'

const store = useSubscriptionStore()
const mobileInput = ref('')
const localError = ref('')  

const handleContinue = async () => {
  localError.value = ''
  
  if (!mobileInput.value || mobileInput.value.length !== 10) {
    localError.value = 'Please enter a valid 10-digit mobile number'
    return
  }

  // Pre-fill the store's mobile number and a default name so we can skip the info step
  store.isHeroFlow = true
  store.setMobileNumber(mobileInput.value)
  if (!store.userName) {
    store.setUserName('Student')
  }
  
  // Directly send the OTP and open the OTP verification modal
  await store.sendOtp()
}
</script>

<style scoped>
</style>
