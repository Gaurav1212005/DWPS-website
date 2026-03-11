# School Website - Product Requirements Document

## Original Problem Statement
Create a comprehensive website for a school with the following main pages:
- Home
- About School
- Vision & Mission
- Management / Principal Message
- Academics
- Admissions
- Facilities
- Activities & Clubs
- Gallery (Photos & Videos)
- News / Events
- Career
- Contact

**Design Requirements:**
- Modern & Minimalist design with clean layout
- Green color scheme as primary theme
- Professional appearance for parents, engaging for students
- Reference: https://www.dwpskolkata.in/

**Key Feature:** "Admission Open 2026-27" banner prominently displayed

## Architecture & Tech Stack
- **Frontend:** React with React Router
- **UI Components:** Shadcn UI components
- **Styling:** Tailwind CSS with custom green theme
- **Mock Data:** mock.js file for demonstration
- **Icons:** Lucide React
- **Notifications:** Sonner toast library

## User Personas
1. **Parents:** Looking for quality education, want to see facilities, academics, admission process
2. **Students:** Interested in activities, facilities, gallery
3. **Staff/Teachers:** Career opportunities
4. **General Public:** Contact information, news and events

## Core Requirements (Static)
1. Responsive design for all devices
2. Clean navigation with dropdown menus
3. Green color theme (HSL: 142 76% 36%)
4. Professional imagery
5. Contact forms with local storage (demo)
6. Modern, accessible UI components

## What's Been Implemented (December 2025)

### Phase 1: Frontend with Mock Data ✓
**Date:** December 2025

#### Completed Components:
1. **Header Component**
   - Admission banner (green background)
   - Top bar with contact info and social media links
   - Logo and school name
   - Desktop navigation with dropdown for About section
   - Mobile responsive menu
   - Active route highlighting

2. **Footer Component**
   - School information
   - Quick links
   - Contact details with icons
   - Social media links
   - Copyright information

3. **Pages Implemented:**
   - **Home:** Hero slider, Why Choose Us (6 cards), Quick Stats, Testimonials (3), Events preview (4), CTA section
   - **About:** Introduction with image, Core Values (6 cards), Affiliation info, Campus tour CTA
   - **Vision & Mission:** Vision and Mission cards, Core Objectives (4), Educational Philosophy
   - **Management:** Chairman and Principal messages with photos and quotes
   - **Academics:** 5 academic levels (Pre-Primary to Senior Secondary), Teaching methodology (6 cards), Special programs (4)
   - **Admissions:** Hero section, Admission process (4 steps), Age criteria table, Required documents, Enquiry form
   - **Facilities:** 6 main facilities with alternating image layout, Additional amenities (6), Safety & Security section
   - **Activities:** Accordion-style activities by category (5 categories), Sports highlights, Cultural activities, Clubs
   - **Gallery:** Photo gallery with category filters (All, Events, Sports, Academics, Infrastructure, Facilities), Video section placeholder
   - **News & Events:** Latest news (4 items), Upcoming events calendar, Recent achievements (3)
   - **Career:** Current openings (4 positions), Application form, Why Join Us section
   - **Contact:** Contact information cards, Contact form, Map placeholder, Office hours

4. **Design Features:**
   - Green primary color (#16a34a / HSL: 142 76% 36%)
   - Smooth animations and transitions
   - Hover effects on cards and buttons
   - Professional imagery from Unsplash/Pexels
   - Clean spacing and typography
   - Card-based layouts with consistent styling

5. **Interactive Features (Frontend Only - Mock):**
   - Hero image slider with auto-play
   - Navigation dropdowns
   - Mobile menu toggle
   - Image hover effects
   - Form submissions (stored in localStorage)
   - Gallery category filtering
   - Toast notifications for form submissions
   - Accordion components for activities

6. **Mock Data Structure:**
   - School information
   - Admission details
   - Events and news
   - Facilities and academics
   - Testimonials and management
   - Career openings
   - Gallery items

## Prioritized Backlog

### P0 Features (Not Yet Implemented)
- Backend API integration (optional)
- Database for storing enquiries and applications
- Admin panel for content management
- Actual video integration in gallery
- Google Maps integration for contact page
- Email notifications for form submissions

### P1 Features (Nice to Have)
- Student/Parent login portal
- Online fee payment
- Document upload for admissions
- Photo/video upload to gallery
- Newsletter subscription
- Live chat support
- Blog section

### P2 Features (Future Enhancements)
- Virtual campus tour (360° view)
- Student achievements showcase
- Alumni section
- E-learning portal integration
- Mobile app
- Multi-language support

## Next Tasks
1. User may want to customize school name, colors, contact info
2. Add actual school photos and content
3. Implement backend if forms need to be processed
4. Add Google Maps for location
5. Integrate video content
6. SEO optimization
7. Performance optimization

## Notes
- All data is currently MOCK data stored in /app/frontend/src/mock.js
- Forms save data to browser localStorage for demonstration
- Images are from Unsplash/Pexels stock photo APIs
- Design follows modern, minimalist principles with professional appearance
- Green color scheme implemented throughout the site
- Fully responsive and mobile-friendly
