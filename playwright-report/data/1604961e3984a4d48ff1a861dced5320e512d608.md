# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: home.spec.js >> Home Page and Navigation >> opens mobile modal and plan selection logic
- Location: e2e/home.spec.js:19:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Compare our Student Plans').or(getByText('Verify your Mobile Number')).first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByText('Compare our Student Plans').or(getByText('Verify your Mobile Number')).first()

```

```yaml
- banner:
  - img "Vistas Learning"
  - text: FOR K–10 STUDENTS ACADEMICS & FUTURE SKILLS
  - button "Toggle theme": light_mode
  - button "star Already Subscribed? Click Here"
  - button "Get Started"
  - button "Select board or syllabus": school Board / Syllabus expand_more
- main:
  - heading "Complete Learning Support. Better Marks. Bright Future." [level=1]
  - text: Spoken English • Coding • Communication • Creativity • Future Skills — All in One Platform
  - img "Vistas Learning Video Poster"
  - text: Your browser does not support the video tag. school Vistas Learning
  - paragraph: Interactive Concepts.
  - paragraph: Learn with Engaging & Animated Videos.
  - text: pause volume_up
  - button "Go to video slide 1"
  - button "Go to video slide 2"
  - button "Go to video slide 3"
  - text: play_circle 15,000+ Videos school Expert Teachers lightbulb Concept Based Learning payments Affordable For Everyone devices Learn Anytime, Anywhere
  - heading "Everything Your Child Gets" [level=2]
  - text: school
  - heading "ACADEMICS" [level=3]
  - paragraph: Maths, Science, Social English, Kannada, Hindi & more
  - text: chevron_right
  - heading "ACADEMICS" [level=3]
  - text: Board Support
  - paragraph: Expert guidance for K-10 students in all core subjects.
  - text: play_circle
  - heading "ANIMATED VIDEOS" [level=3]
  - paragraph: Concepts in easy & engaging way
  - text: chevron_right
  - heading "ANIMATED VIDEOS" [level=3]
  - text: Visual Learning
  - paragraph: Engaging animated lessons that make concepts crystal clear.
  - text: videocam
  - heading "RECORDED CLASSES" [level=3]
  - paragraph: Learn anytime, anywhere
  - text: chevron_right
  - heading "RECORDED CLASSES" [level=3]
  - text: Flexibility
  - paragraph: Access high-quality recorded sessions whenever you need.
  - text: description
  - heading "STUDY MATERIALS" [level=3]
  - paragraph: Chapter-wise notes & PDFs
  - text: chevron_right
  - heading "STUDY MATERIALS" [level=3]
  - text: Resources
  - paragraph: Comprehensive notes and practice PDFs for quick revision.
  - text: check_box
  - heading "TESTS & ASSESSMENTS" [level=3]
  - paragraph: Practice, Analyze & Improve
  - text: chevron_right
  - heading "TESTS & ASSESSMENTS" [level=3]
  - text: Practice
  - paragraph: Smart tests with detailed analytics to track your progress.
  - text: mic
  - heading "SPOKEN ENGLISH" [level=3]
  - paragraph: Basic, Advanced & Business English
  - text: chevron_right
  - heading "SPOKEN ENGLISH" [level=3]
  - text: Language
  - paragraph: Build fluency and confidence in English communication.
  - text: code
  - heading "CODING" [level=3]
  - paragraph: From basics to real-world skills
  - text: chevron_right
  - heading "CODING" [level=3]
  - text: Future Skills
  - paragraph: Learn logical thinking and software development through projects.
  - text: chat
  - heading "COMMUNICATION" [level=3]
  - paragraph: Grammar, Vocabulary & Confidence
  - text: chevron_right
  - heading "COMMUNICATION" [level=3]
  - text: Soft Skills
  - paragraph: Master the art of expression and improve your body language.
  - text: palette
  - heading "CREATIVE LEARNING" [level=3]
  - paragraph: Music, Guitar, Drawing & more
  - text: chevron_right
  - heading "CREATIVE LEARNING" [level=3]
  - text: Arts & Hobbies
  - paragraph: Explore your creative side with Music, Drawing and more.
  - text: more_horiz
  - heading "& MANY MORE" [level=3]
  - paragraph: Future Skills for a Bright Future
  - text: chevron_right
  - heading "& MANY MORE" [level=3]
  - text: Future Skills
  - paragraph: Future Skills for a Bright Future
  - heading "Choose the Best Plan for Your Child" [level=2]
  - heading "3 Months Plan" [level=4]
  - text: ₹999
  - button "SUBSCRIBE NOW"
  - list:
    - listitem: check All Academic Subjects
    - listitem: check Study Materials
    - listitem: close Spoken English
    - listitem: close Recorded Classes
    - listitem: close Tests & Assessments
    - listitem: close Future Skills Access
  - heading "6 Months Plan" [level=4]
  - text: ₹1,499
  - button "SUBSCRIBE NOW"
  - list:
    - listitem: check All Academic Subjects
    - listitem: check Study Materials
    - listitem: close Spoken English
    - listitem: close Recorded Classes
    - listitem: close Tests & Assessments
    - listitem: close Future Skills Access
  - text: ⭐ BEST VALUE ⭐
  - heading "14 Months Plan" [level=4]
  - text: ₹1,999
  - button "SUBSCRIBE NOW"
  - list:
    - listitem: check All Academic Subjects
    - listitem: check Study Materials
    - listitem: check Spoken English
    - listitem: check Recorded Classes
    - listitem: check Tests & Assessments
    - listitem: check Future Skills Access
  - heading "WHY THOUSANDS TRUST US?" [level=2]
  - list:
    - listitem:
      - img
      - text: school Designed for K–10 Students
    - listitem:
      - img
      - text: verified Karnataka State Board + CBSE Support
    - listitem:
      - img
      - text: translate Kannada & English Medium
    - listitem:
      - img
      - text: lightbulb Concept Based Learning
    - listitem:
      - img
      - text: psychology Builds Confidence & Communication
  - button "Start your journey arrow_forward"
  - button "Close modal": close
  - heading "Wait! Check This Out 💰" [level=3]
  - paragraph: You're choosing a short-term plan. Look at what you're missing!
  - table:
    - rowgroup:
      - row "Feature Short Term 14 Months":
        - columnheader "Feature"
        - columnheader "Short Term"
        - columnheader "14 Months"
    - rowgroup:
      - row "Price/month ₹999+ ₹143/mo":
        - cell "Price/month"
        - cell "₹999+"
        - cell "₹143/mo"
      - row "Duration Short 14 Months":
        - cell "Duration"
        - cell "Short"
        - cell "14 Months"
      - row "Spoken English Limited Full Access":
        - cell "Spoken English"
        - cell "Limited"
        - cell "Full Access"
      - row "Future Skills No Yes":
        - cell "Future Skills"
        - cell "No"
        - cell "Yes"
      - row "Savings ₹0 ₹11,987":
        - cell "Savings"
        - cell "₹0"
        - cell "₹11,987"
  - button "Switch to 14 Month Plan"
  - button "CONTINUE WITH PURCHASE"
  - link "Terms & Conditions":
    - /url: https://vistaslearning.com/terms
  - text: "| Version: 0.1.0 © 2026, Vista's Learning. All rights reserved."
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Home Page and Navigation', () => {
  4  |   test('has title and renders AppNavbar and AppFooter', async ({ page }) => {
  5  |     await page.goto('/');
  6  | 
  7  |     // Check title
  8  |     await expect(page).toHaveTitle(/Vistas Learning/);
  9  | 
  10 |     // Navbar checks
  11 |     await expect(page.locator('header img[alt="Vistas Learning"]')).toBeVisible();
  12 |     await expect(page.getByRole('button', { name: 'Get Started' })).toBeVisible();
  13 | 
  14 |     // Footer checks
  15 |     await expect(page.getByText('Terms & Conditions')).toBeVisible();
  16 |     await expect(page.getByText(/Vista's Learning. All rights reserved./)).toBeVisible();
  17 |   });
  18 | 
  19 |   test('opens mobile modal and plan selection logic', async ({ page }) => {
  20 |     await page.goto('/');
  21 | 
  22 |     // Scroll to plans and click one
  23 |     await page.getByRole('button', { name: 'SUBSCRIBE NOW' }).first().click();
  24 | 
  25 |     // Wait for the modal (assuming Comparison Modal or Mobile Verification modal opens)
  26 |     // The "Get Started" or selecting a plan should open the comparison modal since it is 3months or 6months
  27 |     const comparisonHeader = page.getByText('Compare our Student Plans');
  28 |     const mobileHeader = page.getByText('Verify your Mobile Number');
  29 |     
  30 |     // Either of the modals should be visible
> 31 |     await expect(comparisonHeader.or(mobileHeader).first()).toBeVisible();
     |                                                             ^ Error: expect(locator).toBeVisible() failed
  32 |   });
  33 | });
  34 | 
```