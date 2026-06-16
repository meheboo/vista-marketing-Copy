<template>
  <footer class="w-full px-6 py-4 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[var(--text-primary)]/60 border-t border-[var(--border-light)] bg-[var(--bg-main)]/80 backdrop-blur-md z-40 mt-auto">
    <div class="flex items-center gap-4 mb-2 sm:mb-0">
      <a href="https://vistaslearning.com/terms" target="_blank" class="hover:text-[var(--accent-purple)] transition-colors font-medium">Terms & Conditions</a>
      <span class="opacity-50">|</span>
      <span class="font-medium">Version: {{ appVersion }}</span>
    </div>
    <div class="flex items-center font-medium">
      <span>&copy; {{ currentYear }}, Vista's Learning. All rights reserved.</span>
    </div>
  </footer>
</template>

<script setup>
import packageJson from '../../../package.json'
const appVersion = packageJson.version
const currentYear = new Date().getFullYear()
</script>
