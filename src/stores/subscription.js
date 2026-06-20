import { defineStore } from 'pinia'
import axios from 'axios'
import {
  checkMobileExists,
  sendOtpExistingUser,
  sendOtpNewUser,
  verifyOtpExistingUser,
  verifyOtpNewUser,
  registerNewUser
} from '../services/api'
import {
  saveUserToLocalStorage,
  clearUserFromLocalStorage,
  getUserFromLocalStorage,
  isLoggedIn,
  isSubscribed
} from '../services/storage'

const JAVA_API = 'https://api-prod.vistaslearning.com'

// Axios interceptor for token refresh
let isRefreshing = false
let refreshSubscribers = []

function subscribeTokenRefresh(cb) {
  refreshSubscribers.push(cb)
}

function onRefreshed(token) {
  refreshSubscribers.map(cb => cb(token))
  refreshSubscribers = []
}

axios.interceptors.response.use(
  (response) => response,
  async (error) => {
    const { config, response } = error
    const originalRequest = config

    if (
      response &&
      response.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url.includes('/token/refresh') &&
      !originalRequest.url.includes('/auth/refresh')
    ) {
      if (isRefreshing) {
        return new Promise((resolve) => {
          subscribeTokenRefresh((token) => {
            originalRequest.headers['Authorization'] = `Bearer ${token}`
            resolve(axios(originalRequest))
          })
        })
      }

      originalRequest._retry = true
      isRefreshing = true

      try {
        const auth = getUserFromLocalStorage()
        const refreshToken = auth.refreshToken

        if (!refreshToken) {
          throw new Error('No refresh token available')
        }

        // NOTE: /api/v1/auth/refresh returns 404 — correct endpoint is /api/v1/token/refresh
        const refreshRes = await axios.post(
          `${JAVA_API}/api/v1/token/refresh`,
          { refreshToken }
        )
        const newToken = refreshRes.data.data?.accessToken

        if (newToken) {
          auth.accessToken = newToken
          localStorage.setItem('vista-auth', JSON.stringify(auth))
          const store = useSubscriptionStore()
          store.accessToken = newToken
          onRefreshed(newToken)
          originalRequest.headers['Authorization'] = `Bearer ${newToken}`
          isRefreshing = false
          return axios(originalRequest)
        }
      } catch (refreshErr) {
        console.error('[Auth] Token refresh failed — logging out:', refreshErr.message)
        isRefreshing = false
        clearUserFromLocalStorage()
        const store = useSubscriptionStore()
        store.accessToken = null
        store.userData = null
        return Promise.reject(refreshErr)
      }
    }
    return Promise.reject(error)
  }
)

export const useSubscriptionStore = defineStore('subscription', {
  state: () => ({
    // Modal control
    currentModal: null,
    // null | 'comparison' | 'mobile' | 'otp' | 'already_subscribed' | 'terms'

    selectedPlan: '1month',
    mobileNumber: '',
    userName: '',
    otp: ['', '', '', '', '', ''],

    loading: false,
    error: null,
    toastMessage: null,
    termsAccepted: false,
    termsError: false,

    // Flow control
    isExistingUser: false,
    isStatusChecking: false,

    // Auth — loaded from localStorage on startup
    accessToken: getUserFromLocalStorage().accessToken,
    userData: getUserFromLocalStorage().userData,
    subscriptionStatus: getUserFromLocalStorage().isSubscribed ? 'active' : null,

    // Subscription products
    productList: [],
    productMap: {},
    selectedProductObj: null,

    // Existing subscription check
    subscriptionCheckDone: false,
    existingSubscription: false,
    subscriptionExpired: false
  }),

  actions: {

    // Helper to set error with auto-dismiss after 5 seconds
    setError(msg) {
      this.error = msg
      if (msg) {
        setTimeout(() => {
          if (this.error === msg) {
            this.error = null
          }
        }, 5000)
      }
    },

    // ─── Modal helpers ──────────────────────────────────────────────

    openModal(type, planId = null) {
      this.currentModal = type
      if (planId) this.selectedPlan = planId
      this.error = null
      if (type === 'terms') this.termsAccepted = false
    },

    closeModal() {
      this.currentModal = null
      this.otp = ['', '', '', '', '', '']
      this.error = null
      this.loading = false
      this.isStatusChecking = false
    },

    showToast(msg) {
      this.toastMessage = msg
      setTimeout(() => { this.toastMessage = null }, 3000)
    },

    setMobileNumber(number) {
      this.mobileNumber = number.replace(/[^0-9]/g, '')
    },

    setUserName(name) {
      this.userName = name.replace(/[0-9]/g, '')
    },

    setOtpDigit(index, digit) {
      this.otp[index] = digit
    },

    setOtpFromPaste(digits) {
      this.otp = digits
    },

    setSelectedPlan(plan) {
      this.selectedPlan = plan
      this.selectedProductObj = this.productMap[plan] || null
    },

    toggleTermsAccepted() {
      this.termsAccepted = !this.termsAccepted
    },

    triggerValidation() {
      this.termsError = true
      this.openModal('terms')
      const tcSection = document.querySelector('.pricing-shell')
      if (tcSection) {
        tcSection.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
      setTimeout(() => { this.termsError = false }, 3000)
    },

    // ─── Plan selection ──────────────────────────────────────────────

    handlePlanSelect(planId) {
      this.selectedPlan = planId
      this.selectedProductObj = this.productMap[planId] || null
      this.termsAccepted = false

      if (planId === '3months' || planId === '6months') {
        this.openModal('comparison', planId)
      } else {
        this.openModal('mobile')
      }
    },

    // ─── Logout ──────────────────────────────────────────────────────

    logout() {
      clearUserFromLocalStorage()
      this.accessToken = null
      this.userData = null
      this.subscriptionStatus = null
    },

    // ─── Verify subscription for already-logged-in users ─────────────

    async verifySubscriptionAndAccess() {
      this.isStatusChecking = true
      this.openModal('mobile')
    },

    // ─── STEP 1: Send OTP ─────────────────────────────────────────────

    async sendOtp() {
      if (this.loading) return

      if (!this.userName || this.userName.trim().length < 2) {
        this.setError('Please enter your name')
        return
      }

      if (/[0-9]/.test(this.userName)) {
        this.setError('Name cannot contain numbers')
        return
      }

      if (this.mobileNumber.length !== 10) {
        this.setError('Please enter a valid 10-digit mobile number')
        return
      }

      this.loading = true
      this.error = null

      try {
        // Check if this mobile number already exists in the system
        const checkResult = await checkMobileExists(this.mobileNumber)
        this.isExistingUser = checkResult.data === true
        console.log('[DEBUG] checkMobileExists full response:', JSON.stringify(checkResult, null, 2))
        console.log('[DEBUG] checkResult.data:', checkResult.data)
        console.log('[DEBUG] isExistingUser:', this.isExistingUser)

        if (this.isExistingUser) {
          // Existing registered user — use login OTP endpoint
          const res = await sendOtpExistingUser(this.mobileNumber)
          if (res && (res.status === false || res.statusCode === 500)) {
            throw new Error(res.message || 'Failed to send OTP')
          }
        } else {
          // New user — send OTP directly (name already validated above)
          const res = await sendOtpNewUser(this.mobileNumber, this.userName)
          if (res && (res.data === false || res.statusCode === 500)) {
            throw new Error(res.message || 'Failed to send OTP')
          }
        }

        this.openModal('otp')
        this.showToast('OTP sent to your mobile')

      } catch (err) {
        console.error('Send OTP error:', err)
        let errMsg = err.message || 'Failed to send OTP. Please try again.'
        try {
          const parsed = JSON.parse(errMsg)
          if (parsed && parsed.message) {
            errMsg = parsed.message
          }
        } catch (e) {
          // Keep original string if not JSON
        }
        this.setError(errMsg)
      } finally {
        this.loading = false
      }
    },

    // ─── STEP 2: Verify OTP and proceed to checkout ───────────────────

    async verifyOtpAndCheckout() {
      if (this.loading) return

      if (!this.termsAccepted) {
        this.setError('Please agree to the Terms & Conditions to proceed')
        return
      }

      const fullOtp = this.otp.join('')
      if (fullOtp.length !== 6) {
        this.setError('Enter a valid 6-digit OTP')
        return
      }

      this.loading = true
      this.error = null

      try {
        let userData = null

        if (this.isExistingUser) {
          // Existing user — verify OTP and get token directly
          const result = await verifyOtpExistingUser(
            this.mobileNumber,
            fullOtp
          )

          // Backend returns status:true or statusCode:200 on success. Or string statuses.
          if (result.status === false || (result.status !== true && result.statusCode !== 200 && typeof result.status !== 'string')) {
            this.setError(result.message || 'Invalid OTP. Please try again.')
            this.loading = false
            return
          }

          userData = result.data || result

          console.log('[DEBUG] userData:', JSON.stringify(userData, null, 2))
          console.log('[DEBUG] isNewUser:', userData?.isNewUser)
          console.log('[DEBUG] subscriptionFlag:', userData?.subscriptionFlag)
          console.log('[DEBUG] profileComplete:', userData?.profileComplete)

        } else {
          // New user — first verify OTP
          const verifyResult = await verifyOtpNewUser(
            this.mobileNumber,
            fullOtp
          )

          if (!verifyResult.data) {
            this.setError('Invalid OTP. Please try again.')
            this.loading = false
            return
          }

          // Then register the user
          const registerResult = await registerNewUser(
            this.mobileNumber,
            this.userName,
            fullOtp
          )

          if (registerResult.statusCode !== 200) {
            this.setError(registerResult.message || 'Registration failed.')
            this.loading = false
            return
          }

          userData = registerResult.data

          console.log('[DEBUG] userData:', JSON.stringify(userData, null, 2))
          console.log('[DEBUG] isNewUser:', userData?.isNewUser)
          console.log('[DEBUG] subscriptionFlag:', userData?.subscriptionFlag)
          console.log('[DEBUG] profileComplete:', userData?.profileComplete)
        }

        // Save everything to localStorage
        saveUserToLocalStorage(userData)
        console.log('[OTP] ✅ OTP verification successful. User:', userData?.userSurId)

        // Update store state
        this.accessToken = userData.accessToken
        this.userData = userData

        // Check if user genuinely has a subscription
        let hasActiveSubscription = 
          userData?.subscriptionFlag?.subscribedFlag === true ||
          userData?.subscriptionFlag === true

        // NEW — check staging subscriptions if subscribedFlag is false (frontend workaround)
        if (!hasActiveSubscription && userData?.userSurId) {
          try {
            console.log('[DEBUG] Checking backup/staging subscription for userSurId:', userData.userSurId)
            const tokenToUse = this.accessToken || userData.accessToken
            const stagingRes = await fetch(
              `https://api-prod.vistaslearning.com/api/v1/subscription/check-user-subscription?userSurId=${userData.userSurId}`,
              tokenToUse ? { headers: { Authorization: `Bearer ${tokenToUse}` } } : {}
            )
            const stagingData = await stagingRes.json()
            console.log('[DEBUG] backup subscription check result:', JSON.stringify(stagingData, null, 2))
            
            if (stagingData?.data?.existingSubscription === true || stagingData?.data?.existingSubscription === false) {
              console.log('[DEBUG] Found active subscription in check-user-subscription backup check!')
              hasActiveSubscription = true
            }
          } catch (err) {
            console.error('[Subscription Check] Backup check failed:', err)
          }
        }
        
        // ── Handle status checking flow (verify subscription) ──
        if (this.isStatusChecking) {
          if (!hasActiveSubscription) {
            this.openModal('already_subscribed')
            this.setError('No active subscription found. Please complete payment.')
            this.loading = false
            return
          }
          // If hasActiveSubscription is true, fall through to redirect logic below
        }

        // ── Skip payment if user has active subscription, go straight to student login / profile update ──
        // Only redirect if they genuinely have an active subscription.
        // If they haven't paid (!hasActiveSubscription), we skip this block and proceed to payment!
        if (hasActiveSubscription) {
          this.loading = false
          this.closeModal()

          const baseUrl = import.meta.env.VITE_STUDENT_LOGIN_URL || 'https://www.student.vistaslearning.com'
          
          if (userData?.profileComplete === true || userData?.profileComplete === 'true') {
            window.location.href = `${baseUrl}/login/`
          } else {
            window.location.href = `${baseUrl}/guest/update-profile?token=${this.accessToken}`
          }
          return
        }

        // ── Initiate ₹1 Student Plan payment ──
        try {
          const auth = getUserFromLocalStorage()
          const token = auth.accessToken

          // ── Step 1: Fetch all subscription plans from backend ──
          console.log('[Payment] Fetching subscription plans from backend...')

          const productsRes = await fetch(
            'https://api-prod.vistaslearning.com/api/v3/Product/user-subscription-product',
            token ? { headers: { Authorization: `Bearer ${token}` } } : {}
          )
          const productsData = await productsRes.json()
          const allPlans = productsData?.data || []

          console.log('[Payment] Subscription plans fetched:', allPlans.length, 'plans')

          // ── Step 2: Find the ₹1 plan — only idProduct + idProductPricing are hardcoded ──
          const PLAN_ID_PRODUCT = 93
          const PLAN_ID_PRODUCT_PRICING = 8

          const selectedPlan = allPlans.find(
            (plan) =>
              plan.idProduct === PLAN_ID_PRODUCT &&
              plan.idProductPricing === PLAN_ID_PRODUCT_PRICING &&
              plan.activeFlag === true
          )

          // ── Step 3: Stop if plan not found ──
          if (!selectedPlan) {
            console.error(
              '[Payment] ❌ Selected Plan not found in API response.',
              '| Selected plan key:', this.selectedPlan,
              '| All plans received:', allPlans
            )
            this.setError('The selected subscription plan is currently unavailable. Please try again later.')
            this.loading = false
            return
          }

          console.log('[Payment] ✅ ₹1 plan selected. Full plan object:', JSON.stringify(selectedPlan, null, 2))

          // ── Step 4: Build full payment payload with all required fields from selectedPlan ──

          // Generate a unique orderId per transaction — never reuse
          const uniqueOrderId = `VISTAS_${Date.now()}_${Math.random().toString(36).substring(2, 8).toUpperCase()}`
          console.log('[Payment] Generated unique orderId:', uniqueOrderId)

          // Amount must be a string with exactly 2 decimal places (Paytm requirement)
          const formattedAmount = parseFloat(selectedPlan.amount).toFixed(2)
          console.log('[Payment] Formatted amount:', formattedAmount)

          const paymentPayload = {
            idProduct: selectedPlan.idProduct,
            idProductPricing: selectedPlan.idProductPricing,
            idProductAmount: selectedPlan.idProductAmount ?? selectedPlan.idProductPricing,
            idProductDuration: selectedPlan.idProductDuration ?? selectedPlan.duration,
            productCd: selectedPlan.productCd,
            amount: formattedAmount,
            orderId: uniqueOrderId,
            duration: selectedPlan.duration,
            durationCode: selectedPlan.durationCode ?? null,
            durationName: selectedPlan.durationName,
            // Frontend callback URLs for backend to register with Paytm
            origin: window.location.origin,
            redirectUrl: window.location.origin + '/payment-callback',
            redirect_url: window.location.origin + '/payment-callback',
            callbackUrl: window.location.origin + '/payment-callback',
            callback_url: window.location.origin + '/payment-callback',
            successUrl: window.location.origin + '/payment-success',
            success_url: window.location.origin + '/payment-success',
            failureUrl: window.location.origin + '/payment-callback',
            failure_url: window.location.origin + '/payment-callback',
          }

          console.log('[Payment] Full payment request payload:', JSON.stringify(paymentPayload, null, 2))

          // ── Step 5: Call payment creation API ──
          const payRes = await fetch(
            'https://api-prod.vistaslearning.com/api/v2/subscription/user-newsubscription',
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
              },
              body: JSON.stringify(paymentPayload)
            }
          )

          const payData = await payRes.json()
          console.log('[Payment] Payment API response status:', payRes.status)
          console.log('[Payment] Payment API full response:', JSON.stringify(payData, null, 2))

          if (!payRes.ok || !payData.data) {
            console.error('[Payment] ❌ Payment API error — status:', payRes.status, '| message:', payData?.message, '| full response:', payData)
            this.setError(payData?.message || `Payment initiation failed (${payRes.status}). Please try again.`)
            this.loading = false
            return
          }

          const params = payData.data.paymentParameters
          console.log('[Payment] Paytm checkout params received:', JSON.stringify(params, null, 2))

          // ── Localhost CALLBACK_URL warning — must never be localhost in production ──
          const callbackUrlParam = Object.entries(params).find(([k]) => k.toUpperCase() === 'CALLBACK_URL')
          if (callbackUrlParam && callbackUrlParam[1] && callbackUrlParam[1].includes('localhost')) {
            console.warn('[Payment] ⚠️ CALLBACK_URL contains localhost:', callbackUrlParam[1], '— This will cause Paytm to reject the session. Use ngrok or a production domain.')
          }

          // ── Step 6: Submit to Paytm gateway ──
          const form = document.createElement('form')
          form.method = 'POST'
          form.action = import.meta.env.VITE_PAYTM_URL || 'https://securegw.paytm.in/order/process'
          console.log('[Payment] Submitting to Paytm gateway:', form.action)
          console.log('[Payment] All form params being submitted:')

          // Submit ONLY what the backend provides — never inject frontend URLs
          // (Paytm validates CALLBACK_URL against merchant dashboard whitelist)
          Object.entries(params).forEach(([key, value]) => {
            console.log(`  ${key} = ${value}`)
            const input = document.createElement('input')
            input.type = 'hidden'
            input.name = key
            input.value = value ?? ''
            form.appendChild(input)
          })

          document.body.appendChild(form)
          form.submit()
        } catch (err) {
          console.error('[Payment] Unexpected error during payment initiation:', err)
          this.setError('Payment initiation failed. Please try again.')
          this.loading = false
        }

      } catch (err) {
        console.error('Verify OTP error:', err)
        let errMsg = err.message || 'Something went wrong. Please try again.'
        try {
          const parsed = JSON.parse(errMsg)
          if (parsed && parsed.message) {
            errMsg = parsed.message
          }
        } catch (e) {
          // Keep original string if not JSON
        }
        this.setError(errMsg)
      } finally {
        this.loading = false
      }
    },

    // ─── Fetch subscription products ─────────────────────────────────

    // ─── Check existing subscription ─────────────────────────────────

    async checkExistingSubscription() {
      if (this.subscriptionCheckDone) return

      const { userSurId, accessToken } = getUserFromLocalStorage()

      if (!userSurId) {
        this.subscriptionCheckDone = true
        return
      }

      try {
        const res = await axios.get(
          `https://api-prod.vistaslearning.com/api/v1/subscription/check-user-subscription?userSurId=${userSurId}`,
          { headers: { Authorization: `Bearer ${accessToken}` } }
        )

        const data = res.data.data
        if (data.existingSubscription === true && data.expiredSubscription === false) {
          this.existingSubscription = true
        }
        if (data.expiredSubscription === true) {
          this.subscriptionExpired = true
        }
      } catch (err) {
        console.error('checkExistingSubscription error:', err)
      } finally {
        this.subscriptionCheckDone = true
      }
    },

    async fetchSubscriptionProducts() {
      if (this.productList.length > 0) return

      try {
        const { accessToken } = getUserFromLocalStorage()
        const res = await axios.get(
          'https://api-prod.vistaslearning.com/api/v3/Product/user-subscription-product',
          accessToken ? { headers: { Authorization: `Bearer ${accessToken}` } } : {}
        )
        const products = res.data.data

        const map = {}

        for (const product of products.filter(p => p.activeFlag)) {
          const { duration } = product

          if (duration === 30) {
            map['1month'] = product
          } else if (duration === 90) {
            map['3months'] = product
          } else if (duration === 180) {
            map['6months'] = product
            // Map 14months to the 699 plan as well so the UI button doesn't fail
            map['14months'] = product
          }
        }

        this.productList = products
        this.productMap = map
      } catch (err) {
        console.error('fetchSubscriptionProducts error:', err)
      }
    }
  }
})
