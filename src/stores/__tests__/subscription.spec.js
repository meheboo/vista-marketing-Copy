import { setActivePinia, createPinia } from 'pinia'
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

// Mutable mock storage state
let mockStorage = {
  accessToken: 'mock-token',
  userData: { name: 'Test User', subscriptionFlag: false },
  isSubscribed: false
}

function resetMockStorage() {
  mockStorage.accessToken = 'mock-token'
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
    window.location = { href: '', hostname: 'localhost' }
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('initializes with default states', () => {
    const store = useSubscriptionStore()
    expect(store.currentModal).toBeNull()
    expect(store.selectedPlan).toBeNull()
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
    store.accessToken = null // Clear token to prevent auto-checkout bypass in test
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

  it('sets OTP from paste correctly', () => {
    const store = useSubscriptionStore()
    store.setOtpFromPaste(['1', '2', '3', '4', '5', '6'])
    expect(store.otp).toEqual(['1', '2', '3', '4', '5', '6'])
  })

  it('sets selected plan correctly', () => {
    const store = useSubscriptionStore()
    store.setSelectedPlan('3months')
    expect(store.selectedPlan).toBe('3months')
  })

  it('toggles terms accepted correctly', () => {
    const store = useSubscriptionStore()
    expect(store.termsAccepted).toBe(false)
    store.toggleTermsAccepted()
    expect(store.termsAccepted).toBe(true)
  })

  it('triggers validation correctly and resets terms error', () => {
    const store = useSubscriptionStore()
    const mockScrollIntoView = vi.fn()
    document.body.innerHTML = '<div class="pricing-shell"></div>'
    document.querySelector('.pricing-shell').scrollIntoView = mockScrollIntoView

    store.triggerValidation()
    expect(store.termsError).toBe(true)
    expect(store.currentModal).toBe('terms')
    expect(mockScrollIntoView).toHaveBeenCalled()
    
    vi.advanceTimersByTime(3000)
    expect(store.termsError).toBe(false)
  })

  it('handles plan selection correctly', () => {
    const store = useSubscriptionStore()
    store.accessToken = null
    store.handlePlanSelect('3months')
    expect(store.selectedPlan).toBe('3months')
    expect(store.currentModal).toBe('comparison')
    
    store.handlePlanSelect('14months')
    expect(store.selectedPlan).toBe('14months')
    expect(store.currentModal).toBe('mobile')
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

  it('handles sendOtp failing with status false for existing user', async () => {
    const store = useSubscriptionStore()
    store.setUserName('John Doe')
    store.setMobileNumber('9876543210')
    api.checkMobileExists.mockResolvedValue({ data: true })
    api.sendOtpExistingUser.mockResolvedValue({ status: false, message: 'Existing User OTP Failed' })

    await store.sendOtp()
    expect(store.error).toBe('Existing User OTP Failed')
  })

  it('handles sendOtp failing with status false for new user', async () => {
    const store = useSubscriptionStore()
    store.setUserName('John Doe')
    store.setMobileNumber('9876543210')
    api.checkMobileExists.mockResolvedValue({ data: false })
    api.sendOtpNewUser.mockResolvedValue({ data: false, message: 'New User OTP Failed' })

    await store.sendOtp()
    expect(store.error).toBe('New User OTP Failed')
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

  it('processes checkout for existing user successfully', async () => {
    const store = useSubscriptionStore()
    store.termsAccepted = true
    store.otp = ['1', '2', '3', '4', '5', '6']
    store.isExistingUser = true
    store.selectedPlan = '14months'
    
    const mockUserData = { accessToken: 'new-session-token', subscriptionFlag: false }
    api.verifyOtpExistingUser.mockResolvedValue({ status: true, data: mockUserData })

    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        data: {
          paymentParameters: {
            MID: 'test-mid',
            CALLBACK_URL: 'https://api-prod.vistaslearning.com/callback'
          }
        }
      })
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

    expect(api.verifyOtpExistingUser).toHaveBeenCalledWith(store.mobileNumber, '123456')
    expect(store.accessToken).toBe('new-session-token')
    expect(mockFetch).toHaveBeenCalled()
    expect(submitSpy).toHaveBeenCalled()

    createElementSpy.mockRestore()
    appendChildSpy.mockRestore()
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
    store.selectedPlan = '14months'

    api.verifyOtpNewUser.mockResolvedValue({ data: true })
    api.registerNewUser.mockResolvedValue({
      statusCode: 200,
      data: { accessToken: 'new-user-token', subscriptionFlag: false }
    })

    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        data: {
          paymentParameters: {
            MID: 'test-mid'
          }
        }
      })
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

    const mockUserData = { accessToken: 'token', subscriptionFlag: { subscribedFlag: true } }
    api.verifyOtpExistingUser.mockResolvedValue({ status: true, data: mockUserData })

    await store.verifyOtpAndCheckout()

    expect(store.subscriptionStatus).toBe('active')
    expect(store.currentModal).toBe('already_subscribed')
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

  it('skips checkout if user is already subscribed (not in status checking mode)', async () => {
    const store = useSubscriptionStore()
    store.termsAccepted = true
    store.otp = ['1', '2', '3', '4', '5', '6']
    store.isExistingUser = true
    store.isStatusChecking = false

    const mockUserData = { accessToken: 'token', subscriptionFlag: true }
    api.verifyOtpExistingUser.mockResolvedValue({ status: true, data: mockUserData })

    await store.verifyOtpAndCheckout()

    expect(store.subscriptionStatus).toBe('active')
    expect(store.currentModal).toBe('already_subscribed')
  })

  it('activates subscription directly on localStorage when userData in store is missing', async () => {
    const store = useSubscriptionStore()
    store.termsAccepted = true
    store.otp = ['1', '2', '3', '4', '5', '6']
    store.isExistingUser = true
    
    // Force userData to be missing in store by using defineProperty
    const mockUserData = { accessToken: 'token', subscriptionFlag: true }
    api.verifyOtpExistingUser.mockResolvedValue({ status: true, data: mockUserData })

    Object.defineProperty(store, 'userData', {
      get: () => null,
      set: () => {},
      configurable: true
    })

    await store.verifyOtpAndCheckout()

    expect(store.subscriptionStatus).toBe('active')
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

  // initiateCheckoutPayment direct tests
  it('fails initiateCheckoutPayment if selectedProductObj is null', async () => {
    const store = useSubscriptionStore()
    store.selectedPlan = null // selectedProductObj will be null
    await store.initiateCheckoutPayment('token')
    expect(store.error).toBe('Plan details not found. Please try again.')
  })

  it('fails initiateCheckoutPayment if fetch returns not ok', async () => {
    const store = useSubscriptionStore()
    store.selectedPlan = '14months'
    
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ message: 'Payment initiation error from server' })
    })

    await store.initiateCheckoutPayment('token')
    expect(store.error).toBe('Payment initiation error from server')
  })

  it('sets correct cookie domain for vistaslearning.com hostname during checkout', async () => {
    const store = useSubscriptionStore()
    store.selectedPlan = '14months'
    
    const originalHostname = window.location.hostname
    window.location.hostname = 'vistaslearning.com'
    window.location.origin = 'https://vistaslearning.com'
    
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        data: { paymentParameters: { MID: 'test' } }
      })
    })

    // intercept form submission
    const submitSpy = vi.fn()
    vi.spyOn(document, 'createElement').mockImplementation((tagName) => {
      if (tagName === 'form') {
        return { method: '', action: '', appendChild: vi.fn(), submit: submitSpy }
      }
      return { type: '', name: '', value: '' }
    })
    vi.spyOn(document.body, 'appendChild').mockImplementation(() => {})

    let cookieSet = ''
    const originalCookie = Object.getOwnPropertyDescriptor(Document.prototype, 'cookie')
    Object.defineProperty(document, 'cookie', {
      set: (val) => { cookieSet = val },
      get: () => cookieSet,
      configurable: true
    })

    await store.initiateCheckoutPayment('token')
    
    // Cookie should contain the domain string
    expect(cookieSet).toContain('domain=.vistaslearning.com;')
    
    // Clean up
    if (originalCookie) {
      Object.defineProperty(document, 'cookie', originalCookie)
    } else {
      delete document.cookie
    }
    window.location.hostname = originalHostname
    vi.restoreAllMocks()
  })

  it('handles verifySubscriptionAndAccess when logged in but token expired', async () => {
    const store = useSubscriptionStore()
    store.accessToken = 'expired-token'
    storage.isTokenExpired = vi.fn(() => true)
    
    const logoutSpy = vi.spyOn(store, 'logout')
    
    await store.verifySubscriptionAndAccess()
    
    expect(logoutSpy).toHaveBeenCalled()
    storage.isTokenExpired = vi.fn(() => false) // reset
  })

  it('handles verifySubscriptionAndAccess throwing error', async () => {
    const store = useSubscriptionStore()
    store.accessToken = 'valid-token'
    store.userData = { userSurId: '123' }
    
    global.fetch = vi.fn().mockRejectedValue(new Error('Network error'))
    
    await store.verifySubscriptionAndAccess()
    
    expect(store.error).toBe('Verification failed. Please try again.')
  })
})
