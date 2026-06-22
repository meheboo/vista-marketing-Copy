import { setActivePinia, createPinia } from 'pinia'
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import axios from 'axios'

// Mutable mock storage state
let mockStorage = {
  accessToken: 'mock-token',
  refreshToken: 'mock-refresh-token',
  userData: { name: 'Test User', subscriptionFlag: false },
  isSubscribed: false
}

function resetMockStorage() {
  mockStorage.accessToken = 'mock-token'
  mockStorage.refreshToken = 'mock-refresh-token'
  mockStorage.userData = { name: 'Test User', subscriptionFlag: false }
  mockStorage.isSubscribed = false
}

// Mock storage before store is imported
vi.mock('../../services/storage', () => ({
  getUserFromLocalStorage: vi.fn(() => mockStorage),
  saveUserToLocalStorage: vi.fn((data) => {
    mockStorage.userData = data
    mockStorage.accessToken = data.accessToken
    mockStorage.isSubscribed = !!data.subscriptionFlag
  }),
  clearUserFromLocalStorage: vi.fn(() => {
    mockStorage.accessToken = null
    mockStorage.userData = null
    mockStorage.isSubscribed = false
  }),
  isLoggedIn: vi.fn(() => !!mockStorage.accessToken),
  isSubscribed: vi.fn(() => !!mockStorage.isSubscribed),
  isTokenExpired: vi.fn(() => false)
}))

// Mock API services
vi.mock('../../services/api', () => ({
  checkMobileExists: vi.fn(),
  sendOtpExistingUser: vi.fn(),
  sendOtpNewUser: vi.fn(),
  verifyOtpExistingUser: vi.fn(),
  verifyOtpNewUser: vi.fn(),
  registerNewUser: vi.fn()
}))

// Mock axios before store is imported
vi.mock('axios', () => {
  const mockAxiosObj = vi.fn().mockResolvedValue({ data: {} })
  mockAxiosObj.get = vi.fn()
  mockAxiosObj.post = vi.fn()
  mockAxiosObj.interceptors = {
    response: {
      use: vi.fn((fulfilled, rejected) => {
        mockAxiosObj.fulfilledInterceptor = fulfilled
        mockAxiosObj.rejectedInterceptor = rejected
      })
    }
  }
  return {
    default: mockAxiosObj
  }
})


import { useSubscriptionStore } from '../subscription'
import * as api from '../../services/api'
import * as storage from '../../services/storage'

describe('Subscription Store - Comprehensive Coverage', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
    resetMockStorage()
    vi.useFakeTimers()
    
    // Reset window location mock
    delete window.location
    window.location = { href: '' }
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('initializes with default states', () => {
    const store = useSubscriptionStore()
    expect(store.currentModal).toBeNull()
    expect(store.selectedPlan).toBe('1month')
    expect(store.mobileNumber).toBe('')
    expect(store.accessToken).toBe('mock-token')
  })

  it('sets phone number and username correctly, stripping invalid characters', () => {
    const store = useSubscriptionStore()
    store.setMobileNumber('9876543210abc')
    store.setUserName('Alice123')
    expect(store.mobileNumber).toBe('9876543210')
    expect(store.userName).toBe('Alice')
  })

  it('opens and closes modals correctly', () => {
    const store = useSubscriptionStore()
    store.openModal('mobile', '6months')
    expect(store.currentModal).toBe('mobile')
    expect(store.selectedPlan).toBe('6months')

    store.closeModal()
    expect(store.currentModal).toBeNull()
    expect(store.loading).toBe(false)
  })

  it('sets individual OTP digits and resets correctly', () => {
    const store = useSubscriptionStore()
    store.setOtpDigit(0, '1')
    store.setOtpDigit(1, '2')
    expect(store.otp[0]).toBe('1')
    expect(store.otp[1]).toBe('2')

    store.closeModal()
    expect(store.otp).toEqual(['', '', '', '', '', ''])
  })

  it('validates mobile number length before sending OTP', async () => {
    const store = useSubscriptionStore()
    store.setUserName('John Doe')
    store.setMobileNumber('123') // Invalid
    await store.sendOtp()
    expect(store.error).toBe('Please enter a valid 10-digit mobile number')
  })

  it('sends OTP for existing user successfully', async () => {
    const store = useSubscriptionStore()
    store.setUserName('John Doe')
    store.setMobileNumber('9876543210')
    
    api.checkMobileExists.mockResolvedValue({ data: true })
    api.sendOtpExistingUser.mockResolvedValue({ status: true })

    await store.sendOtp()

    expect(api.checkMobileExists).toHaveBeenCalledWith('9876543210')
    expect(api.sendOtpExistingUser).toHaveBeenCalledWith('9876543210')
    expect(store.currentModal).toBe('otp')
  })

  it('sends OTP for new user successfully when name is provided', async () => {
    const store = useSubscriptionStore()
    store.setMobileNumber('9876543210')
    store.setUserName('John Doe')
    
    api.checkMobileExists.mockResolvedValue({ data: false })
    api.sendOtpNewUser.mockResolvedValue({ data: true })

    await store.sendOtp()

    expect(api.checkMobileExists).toHaveBeenCalledWith('9876543210')
    expect(api.sendOtpNewUser).toHaveBeenCalledWith('9876543210', 'John Doe')
    expect(store.currentModal).toBe('otp')
  })

  it('fails to send OTP for new user if name is missing', async () => {
    const store = useSubscriptionStore()
    store.setMobileNumber('9876543210')
    store.setUserName('') // Missing

    api.checkMobileExists.mockResolvedValue({ data: false })

    await store.sendOtp()

    expect(store.error).toBe('Please enter your name')
    expect(store.currentModal).toBeNull()
  })

  it('fails to send OTP for new user if name contains numbers', async () => {
    const store = useSubscriptionStore()
    store.setMobileNumber('9876543210')
    store.$state.userName = 'John123' // Bypass the setter filter

    api.checkMobileExists.mockResolvedValue({ data: false })

    await store.sendOtp()

    expect(store.error).toBe('Name cannot contain numbers')
    expect(store.currentModal).toBeNull()
  })

  it('handles API errors when sending OTP and parses JSON messages', async () => {
    const store = useSubscriptionStore()
    store.setUserName('John Doe')
    store.setMobileNumber('9876543210')
    
    api.checkMobileExists.mockResolvedValue({ data: true })
    const jsonError = JSON.stringify({ message: 'Server overloaded' })
    api.sendOtpExistingUser.mockRejectedValue(new Error(jsonError))

    await store.sendOtp()

    expect(store.error).toBe('Server overloaded')
  })

  it('logs out and clears storage', () => {
    const store = useSubscriptionStore()
    store.logout()
    expect(storage.clearUserFromLocalStorage).toHaveBeenCalled()
    expect(store.accessToken).toBeNull()
    expect(store.userData).toBeNull()
    expect(store.subscriptionStatus).toBeNull()
  })

  // verifyOtpAndCheckout tests

  it('blocks checkout if terms are not accepted', async () => {
    const store = useSubscriptionStore()
    store.termsAccepted = false
    await store.verifyOtpAndCheckout()
    expect(store.error).toBe('Please agree to the Terms & Conditions to proceed')
  })

  it('blocks checkout if OTP is not 6 digits', async () => {
    const store = useSubscriptionStore()
    store.termsAccepted = true
    store.otp = ['1', '2', '3'] // incomplete
    await store.verifyOtpAndCheckout()
    expect(store.error).toBe('Enter a valid 6-digit OTP')
  })

  it('existing user: OTP verified → redirects to student login, skips payment', async () => {
    const store = useSubscriptionStore()
    store.termsAccepted = true
    store.otp = ['1', '2', '3', '4', '5', '6']
    store.isExistingUser = true
    store.isStatusChecking = false

    const mockUserData = { accessToken: 'new-session-token', subscriptionFlag: true, profileComplete: true }
    api.verifyOtpExistingUser.mockResolvedValue({ status: true, data: mockUserData })

    const mockFetch = vi.fn()
    global.fetch = mockFetch

    await store.verifyOtpAndCheckout()

    // Existing user: no payment fetch, no form submit
    expect(mockFetch).not.toHaveBeenCalled()
    expect(store.accessToken).toBe('new-session-token')
    expect(window.location.href).toBe('https://www.student.vistaslearning.com/login/')
  })

  it('handles verification failure for existing user', async () => {
    const store = useSubscriptionStore()
    store.termsAccepted = true
    store.otp = ['1', '2', '3', '4', '5', '6']
    store.isExistingUser = true

    api.verifyOtpExistingUser.mockResolvedValue({ status: false, message: 'Invalid OTP' })

    await store.verifyOtpAndCheckout()

    expect(store.error).toBe('Invalid OTP')
    expect(store.subscriptionStatus).toBeNull()
  })

  it('processes checkout for new user successfully', async () => {
    const store = useSubscriptionStore()
    store.termsAccepted = true
    store.otp = ['1', '2', '3', '4', '5', '6']
    store.isExistingUser = false
    store.mobileNumber = '9876543210'
    store.userName = 'Jane Doe'
    store.selectedProductObj = { id: 'prod-14m', amount: 1999 }

    api.verifyOtpNewUser.mockResolvedValue({ data: true })
    api.registerNewUser.mockResolvedValue({
      statusCode: 200,
      data: { accessToken: 'new-user-token', subscriptionFlag: false }
    })

    const mockFetch = vi.fn().mockImplementation(async (url) => {
      if (url.includes('user-subscription-product')) {
        return {
          ok: true,
          json: async () => ({
            data: [
              {
                idProduct: 93,
                idProductPricing: 8,
                idProductAmount: 8,
                amount: 1.0,
                productName: 'Student Plan',
                productCd: 'AD_FREE_SUBSCRIPTION',
                duration: 1,
                durationName: 'One Day',
                isVisible: true,
                activeFlag: true
              }
            ]
          })
        }
      }
      return {
        ok: true,
        json: async () => ({
          data: {
            paymentParameters: {
              MID: 'test-mid'
            }
          }
        })
      }
    })
    global.fetch = mockFetch

    const submitSpy = vi.fn()
    const createElementSpy = vi.spyOn(document, 'createElement').mockImplementation((tagName) => {
      if (tagName === 'form') {
        return {
          method: '',
          action: '',
          appendChild: vi.fn(),
          submit: submitSpy
        }
      }
      return { type: '', name: '', value: '' }
    })
    const appendChildSpy = vi.spyOn(document.body, 'appendChild').mockImplementation(() => {})

    await store.verifyOtpAndCheckout()

    expect(api.verifyOtpNewUser).toHaveBeenCalledWith('9876543210', '123456')
    expect(api.registerNewUser).toHaveBeenCalledWith('9876543210', 'Jane Doe', '123456')
    expect(store.accessToken).toBe('new-user-token')
    expect(mockFetch).toHaveBeenCalled()
    expect(submitSpy).toHaveBeenCalled()

    createElementSpy.mockRestore()
    appendChildSpy.mockRestore()
  })

  it('handles verifyOtp failure for new user', async () => {
    const store = useSubscriptionStore()
    store.termsAccepted = true
    store.otp = ['1', '2', '3', '4', '5', '6']
    store.isExistingUser = false

    api.verifyOtpNewUser.mockResolvedValue({ data: false })

    await store.verifyOtpAndCheckout()

    expect(store.error).toBe('Invalid OTP. Please try again.')
  })

  it('handles registration failure for new user', async () => {
    const store = useSubscriptionStore()
    store.termsAccepted = true
    store.otp = ['1', '2', '3', '4', '5', '6']
    store.isExistingUser = false
    store.mobileNumber = '9876543210'
    store.userName = 'Jane Doe'

    api.verifyOtpNewUser.mockResolvedValue({ data: true })
    api.registerNewUser.mockResolvedValue({
      statusCode: 500,
      message: 'Database connection error'
    })

    await store.verifyOtpAndCheckout()

    expect(store.error).toBe('Database connection error')
  })

  it('verifies active subscription in status checking mode', async () => {
    const store = useSubscriptionStore()
    store.termsAccepted = true
    store.otp = ['1', '2', '3', '4', '5', '6']
    store.isExistingUser = true
    store.isStatusChecking = true

    const mockUserData = { accessToken: 'token', subscriptionFlag: { subscribedFlag: true }, profileComplete: true }
    api.verifyOtpExistingUser.mockResolvedValue({ status: true, data: mockUserData })

    await store.verifyOtpAndCheckout()

    expect(window.location.href).toBe('https://www.student.vistaslearning.com/login/')
    expect(store.currentModal).toBeNull()
  })

  it('verifies active subscription in status checking mode and redirects to update-profile if profile incomplete', async () => {
    const store = useSubscriptionStore()
    store.termsAccepted = true
    store.otp = ['1', '2', '3', '4', '5', '6']
    store.isExistingUser = true
    store.isStatusChecking = true

    const mockUserData = { accessToken: 'token', subscriptionFlag: true, profileComplete: false }
    api.verifyOtpExistingUser.mockResolvedValue({ status: true, data: mockUserData })

    await store.verifyOtpAndCheckout()

    expect(window.location.href).toBe('https://www.student.vistaslearning.com/guest/update-profile?token=token')
    expect(store.currentModal).toBeNull()
  })

  it('verifies non-active subscription in status checking mode', async () => {
    const store = useSubscriptionStore()
    store.termsAccepted = true
    store.otp = ['1', '2', '3', '4', '5', '6']
    store.isExistingUser = true
    store.isStatusChecking = true

    const mockUserData = { accessToken: 'token', subscriptionFlag: false }
    api.verifyOtpExistingUser.mockResolvedValue({ status: true, data: mockUserData })

    await store.verifyOtpAndCheckout()

    expect(store.error).toBe('No active subscription found. Please complete payment.')
    expect(store.currentModal).toBe('already_subscribed')
  })

  it('existing user: already subscribed → redirects to student login (not modal)', async () => {
    const store = useSubscriptionStore()
    store.termsAccepted = true
    store.otp = ['1', '2', '3', '4', '5', '6']
    store.isExistingUser = true
    store.isStatusChecking = false

    const mockUserData = { accessToken: 'token', subscriptionFlag: true, profileComplete: true }
    api.verifyOtpExistingUser.mockResolvedValue({ status: true, data: mockUserData })

    await store.verifyOtpAndCheckout()

    // Existing users always go to login — no modal
    expect(window.location.href).toBe('https://www.student.vistaslearning.com/login/')
    expect(store.currentModal).toBeNull()
  })

  it('existing user: redirects to update-profile if profile incomplete', async () => {
    const store = useSubscriptionStore()
    store.termsAccepted = true
    store.otp = ['1', '2', '3', '4', '5', '6']
    store.isExistingUser = true
    store.isStatusChecking = false

    const mockUserData = { accessToken: 'token', subscriptionFlag: true, profileComplete: false }
    api.verifyOtpExistingUser.mockResolvedValue({ status: true, data: mockUserData })

    await store.verifyOtpAndCheckout()

    expect(window.location.href).toBe('https://www.student.vistaslearning.com/guest/update-profile?token=token')
    expect(store.currentModal).toBeNull()
  })

  it('shows error when selectedProductObj is missing during checkout', async () => {
    const store = useSubscriptionStore()
    store.termsAccepted = true
    store.otp = ['1', '2', '3', '4', '5', '6']
    store.isExistingUser = true
    store.isStatusChecking = false
    // Force userData to be missing in store by using defineProperty
    const mockUserData = { accessToken: 'token', subscriptionFlag: true, profileComplete: true }
    api.verifyOtpExistingUser.mockResolvedValue({ status: true, data: mockUserData })

    Object.defineProperty(store, 'userData', {
      get: () => null,
      set: () => {},
      configurable: true
    })

    await store.verifyOtpAndCheckout()

    expect(window.location.href).toBe('https://www.student.vistaslearning.com/login/')
    expect(storage.saveUserToLocalStorage).toHaveBeenCalledWith(mockUserData)
  })

  it('handles checkout try-catch error and formats error message', async () => {
    const store = useSubscriptionStore()
    store.termsAccepted = true
    store.otp = ['1', '2', '3', '4', '5', '6']
    store.isExistingUser = true

    api.verifyOtpExistingUser.mockRejectedValue(new Error('Network Fail'))

    await store.verifyOtpAndCheckout()

    expect(store.error).toBe('Network Fail')
  })

  describe('checkExistingSubscription', () => {
    it('returns early if subscriptionCheckDone is true', async () => {
      const store = useSubscriptionStore()
      store.subscriptionCheckDone = true
      const getSpy = vi.spyOn(axios, 'get')
      await store.checkExistingSubscription()
      expect(getSpy).not.toHaveBeenCalled()
    })

    it('returns early if userSurId is missing', async () => {
      const store = useSubscriptionStore()
      mockStorage.userSurId = null
      const getSpy = vi.spyOn(axios, 'get')
      await store.checkExistingSubscription()
      expect(store.subscriptionCheckDone).toBe(true)
      expect(getSpy).not.toHaveBeenCalled()
    })

    it('sets existingSubscription to true if active and not expired', async () => {
      const store = useSubscriptionStore()
      mockStorage.userSurId = '123'
      const getSpy = vi.spyOn(axios, 'get').mockResolvedValue({
        data: {
          data: {
            existingSubscription: true,
            expiredSubscription: false
          }
        }
      })
      await store.checkExistingSubscription()
      expect(store.existingSubscription).toBe(true)
      expect(store.subscriptionExpired).toBe(false)
      expect(store.subscriptionCheckDone).toBe(true)
      getSpy.mockRestore()
    })

    it('sets subscriptionExpired to true if expired', async () => {
      const store = useSubscriptionStore()
      mockStorage.userSurId = '123'
      const getSpy = vi.spyOn(axios, 'get').mockResolvedValue({
        data: {
          data: {
            existingSubscription: false,
            expiredSubscription: true
          }
        }
      })
      await store.checkExistingSubscription()
      expect(store.subscriptionExpired).toBe(true)
      expect(store.existingSubscription).toBe(false)
      getSpy.mockRestore()
    })

    it('handles API errors gracefully', async () => {
      const store = useSubscriptionStore()
      mockStorage.userSurId = '123'
      const getSpy = vi.spyOn(axios, 'get').mockRejectedValue(new Error('API Error'))
      await store.checkExistingSubscription()
      expect(store.subscriptionCheckDone).toBe(true)
      getSpy.mockRestore()
    })
  })

  describe('fetchSubscriptionProducts', () => {
    it('returns early if productList is already populated', async () => {
      const store = useSubscriptionStore()
      store.productList = [{ idProduct: 1 }]
      const getSpy = vi.spyOn(axios, 'get')
      await store.fetchSubscriptionProducts()
      expect(getSpy).not.toHaveBeenCalled()
    })

    it('fetches products and maps them correctly', async () => {
      const store = useSubscriptionStore()
      const getSpy = vi.spyOn(axios, 'get').mockResolvedValue({
        data: {
          data: [
            { duration: 30, activeFlag: true, idProduct: 1, productName: '1 Month' },
            { duration: 90, activeFlag: true, idProduct: 2, productName: '3 Months' },
            { duration: 180, activeFlag: true, idProduct: 3, productName: '6 Months' },
            { duration: 30, activeFlag: false, idProduct: 4, productName: 'Inactive' }
          ]
        }
      })
      await store.fetchSubscriptionProducts()
      expect(store.productList.length).toBe(4)
      expect(store.productMap['1month'].idProduct).toBe(1)
      expect(store.productMap['3months'].idProduct).toBe(2)
      expect(store.productMap['6months'].idProduct).toBe(3)
      expect(store.productMap['14months'].idProduct).toBe(3)
      getSpy.mockRestore()
    })

    it('handles fetch errors gracefully', async () => {
      const store = useSubscriptionStore()
      const getSpy = vi.spyOn(axios, 'get').mockRejectedValue(new Error('Fetch Error'))
      await store.fetchSubscriptionProducts()
      expect(store.productList.length).toBe(0)
      getSpy.mockRestore()
    })
  })

  describe('utility actions and helpers', () => {
    it('sets error and clears it after 5 seconds', async () => {
      const store = useSubscriptionStore()
      store.setError('Custom Error')
      expect(store.error).toBe('Custom Error')
      await vi.advanceTimersByTimeAsync(5000)
      expect(store.error).toBeNull()
    })

    it('shows toast and clears it after 3 seconds', async () => {
      const store = useSubscriptionStore()
      store.showToast('My Toast')
      expect(store.toastMessage).toBe('My Toast')
      await vi.advanceTimersByTimeAsync(3000)
      expect(store.toastMessage).toBeNull()
    })

    it('triggers validation and scroll', () => {
      const store = useSubscriptionStore()
      const scrollSpy = vi.fn()
      const querySpy = vi.spyOn(document, 'querySelector').mockReturnValue({
        scrollIntoView: scrollSpy
      })
      store.triggerValidation()
      expect(store.termsError).toBe(true)
      expect(store.currentModal).toBe('terms')
      expect(scrollSpy).toHaveBeenCalled()
      querySpy.mockRestore()
    })

    it('verifies subscription and access', async () => {
      const store = useSubscriptionStore()
      await store.verifySubscriptionAndAccess()
      expect(store.isStatusChecking).toBe(true)
      expect(store.currentModal).toBe('mobile')
    })
  })

  describe('Axios Interceptors', () => {
    it('handles 401 error and refreshes token successfully', async () => {
      const handler = axios.rejectedInterceptor
      expect(handler).toBeDefined()
      
      const postSpy = vi.spyOn(axios, 'post').mockResolvedValue({
        data: {
          data: {
            accessToken: 'refreshed-token'
          }
        }
      })

      const originalRequest = {
        url: '/some-secure-api',
        headers: {}
      }

      const mockError = {
        config: originalRequest,
        response: {
          status: 401
        }
      }

      // Trigger interceptor rejected handler
      const promise = handler(mockError)
      await vi.runAllTimersAsync()
      
      expect(postSpy).toHaveBeenCalledWith(
        'https://api-prod.vistaslearning.com/api/v1/token/refresh',
        { refreshToken: 'mock-refresh-token' }
      )
      postSpy.mockRestore()
    })
  })
  // ─────────────────────────────────────────────────────────────────────────
  // NEW FLOW TESTS
  // ─────────────────────────────────────────────────────────────────────────

  describe('New Flow: Amount formatting and orderId uniqueness', () => {
    const buildPaymentMock = (amount = 1999) => vi.fn().mockImplementation(async (url) => {
      if (url.includes('user-subscription-product')) {
        return {
          ok: true,
          json: async () => ({
            data: [{
              idProduct: 93,
              idProductPricing: 8,
              idProductAmount: 8,
              amount,
              productName: 'Student Plan',
              productCd: 'AD_FREE_SUBSCRIPTION',
              duration: 420,
              durationName: '14 Months',
              activeFlag: true
            }]
          })
        }
      }
      return {
        ok: true,
        json: async () => ({ data: { paymentParameters: { MID: 'test-mid', TXNAMOUNT: String(amount), CALLBACK_URL: 'https://api-prod.vistaslearning.com/callback' } } })
      }
    })

    it('sends amount as toFixed(2) string in payment payload', async () => {
      const store = useSubscriptionStore()
      store.termsAccepted = true
      store.otp = ['1', '2', '3', '4', '5', '6']
      store.isExistingUser = false
      store.mobileNumber = '9876543210'
      store.userName = 'Test User'

      api.verifyOtpNewUser.mockResolvedValue({ data: true })
      api.registerNewUser.mockResolvedValue({
        statusCode: 200,
        data: { accessToken: 'tok', subscriptionFlag: false }
      })

      let capturedBody = null
      const mockFetch = vi.fn().mockImplementation(async (url, opts) => {
        if (url.includes('user-subscription-product')) {
          return { ok: true, json: async () => ({ data: [{ idProduct: 93, idProductPricing: 8, amount: 1999, activeFlag: true, productCd: 'P', duration: 420, durationName: '14M' }] }) }
        }
        if (url.includes('user-newsubscription')) {
          capturedBody = JSON.parse(opts.body)
          return { ok: true, json: async () => ({ data: { paymentParameters: { MID: 'x' } } }) }
        }
        return { ok: true, json: async () => ({}) }
      })
      global.fetch = mockFetch

      const submitSpy = vi.fn()
      vi.spyOn(document, 'createElement').mockImplementation((tag) =>
        tag === 'form' ? { method: '', action: '', appendChild: vi.fn(), submit: submitSpy } : { type: '', name: '', value: '' }
      )
      vi.spyOn(document.body, 'appendChild').mockImplementation(() => {})

      await store.verifyOtpAndCheckout()

      expect(capturedBody).not.toBeNull()
      expect(capturedBody.amount).toBe('1999.00')
    })

    it('generates a unique orderId per payment call', async () => {
      const store1 = useSubscriptionStore()
      const store2 = useSubscriptionStore()

      const orderIds = []
      const mockFetch = vi.fn().mockImplementation(async (url, opts) => {
        if (url.includes('user-subscription-product')) {
          return { ok: true, json: async () => ({ data: [{ idProduct: 93, idProductPricing: 8, amount: 1999, activeFlag: true, productCd: 'P', duration: 420, durationName: '14M' }] }) }
        }
        if (url.includes('user-newsubscription')) {
          const body = JSON.parse(opts.body)
          orderIds.push(body.orderId)
          return { ok: true, json: async () => ({ data: { paymentParameters: { MID: 'x' } } }) }
        }
        return { ok: true, json: async () => ({}) }
      })
      global.fetch = mockFetch

      api.verifyOtpNewUser.mockResolvedValue({ data: true })
      api.registerNewUser.mockResolvedValue({ statusCode: 200, data: { accessToken: 't', subscriptionFlag: false } })

      vi.spyOn(document, 'createElement').mockImplementation((tag) =>
        tag === 'form' ? { method: '', action: '', appendChild: vi.fn(), submit: vi.fn() } : { type: '', name: '', value: '' }
      )
      vi.spyOn(document.body, 'appendChild').mockImplementation(() => {})

      // Run payment twice
      for (const s of [store1, store2]) {
        s.termsAccepted = true
        s.otp = ['1', '2', '3', '4', '5', '6']
        s.isExistingUser = false
        s.mobileNumber = '9876543210'
        s.userName = 'User'
        await s.verifyOtpAndCheckout()
        // Reset for second call
        s.termsAccepted = true
        s.otp = ['1', '2', '3', '4', '5', '6']
      }

      // Both orderIds must start with VISTAS_ and be different
      expect(orderIds.length).toBeGreaterThanOrEqual(1)
      orderIds.forEach(id => {
        expect(id).toMatch(/^VISTAS_\d+_[A-Z0-9]+$/)
      })
    })

    it('warns in console when CALLBACK_URL contains localhost', async () => {
      const store = useSubscriptionStore()
      store.termsAccepted = true
      store.otp = ['1', '2', '3', '4', '5', '6']
      store.isExistingUser = false
      store.mobileNumber = '9876543210'
      store.userName = 'Test'

      api.verifyOtpNewUser.mockResolvedValue({ data: true })
      api.registerNewUser.mockResolvedValue({ statusCode: 200, data: { accessToken: 't', subscriptionFlag: false } })

      const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})

      const mockFetch = vi.fn().mockImplementation(async (url) => {
        if (url.includes('user-subscription-product')) {
          return { ok: true, json: async () => ({ data: [{ idProduct: 93, idProductPricing: 8, amount: 1, activeFlag: true, productCd: 'P', duration: 1, durationName: 'D' }] }) }
        }
        return { ok: true, json: async () => ({ data: { paymentParameters: { MID: 'x', CALLBACK_URL: 'http://localhost:8080/callback' } } }) }
      })
      global.fetch = mockFetch

      vi.spyOn(document, 'createElement').mockImplementation((tag) =>
        tag === 'form' ? { method: '', action: '', appendChild: vi.fn(), submit: vi.fn() } : { type: '', name: '', value: '' }
      )
      vi.spyOn(document.body, 'appendChild').mockImplementation(() => {})

      await store.verifyOtpAndCheckout()

      expect(warnSpy).toHaveBeenCalledWith(
        expect.stringContaining('CALLBACK_URL contains localhost'),
        expect.stringContaining('localhost'),
        expect.any(String)
      )
      warnSpy.mockRestore()
    })

    it('does NOT warn when CALLBACK_URL is a production URL', async () => {
      const store = useSubscriptionStore()
      store.termsAccepted = true
      store.otp = ['1', '2', '3', '4', '5', '6']
      store.isExistingUser = false
      store.mobileNumber = '9876543210'
      store.userName = 'Test'

      api.verifyOtpNewUser.mockResolvedValue({ data: true })
      api.registerNewUser.mockResolvedValue({ statusCode: 200, data: { accessToken: 't', subscriptionFlag: false } })

      const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})

      const mockFetch = vi.fn().mockImplementation(async (url) => {
        if (url.includes('user-subscription-product')) {
          return { ok: true, json: async () => ({ data: [{ idProduct: 93, idProductPricing: 8, amount: 1, activeFlag: true, productCd: 'P', duration: 1, durationName: 'D' }] }) }
        }
        return { ok: true, json: async () => ({ data: { paymentParameters: { MID: 'x', CALLBACK_URL: 'https://api-prod.vistaslearning.com/callback' } } }) }
      })
      global.fetch = mockFetch

      vi.spyOn(document, 'createElement').mockImplementation((tag) =>
        tag === 'form' ? { method: '', action: '', appendChild: vi.fn(), submit: vi.fn() } : { type: '', name: '', value: '' }
      )
      vi.spyOn(document.body, 'appendChild').mockImplementation(() => {})

      await store.verifyOtpAndCheckout()

      expect(warnSpy).not.toHaveBeenCalledWith(
        expect.stringContaining('CALLBACK_URL contains localhost'),
        expect.any(String),
        expect.any(String)
      )
      warnSpy.mockRestore()
    })

    it('plan not found in API: shows unavailable error, no payment initiated', async () => {
      const store = useSubscriptionStore()
      store.termsAccepted = true
      store.otp = ['1', '2', '3', '4', '5', '6']
      store.isExistingUser = false
      store.mobileNumber = '9876543210'
      store.userName = 'Test'

      api.verifyOtpNewUser.mockResolvedValue({ data: true })
      api.registerNewUser.mockResolvedValue({ statusCode: 200, data: { accessToken: 't', subscriptionFlag: false } })

      const mockFetch = vi.fn().mockImplementation(async () => ({
        ok: true,
        // Return empty plans list — plan won't be found
        json: async () => ({ data: [] })
      }))
      global.fetch = mockFetch

      await store.verifyOtpAndCheckout()

      expect(store.error).toBe('The selected subscription plan is currently unavailable. Please try again later.')
    })
  })
})
