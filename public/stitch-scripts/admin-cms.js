(function () {
      
      const pagesData = {
        home: {
          name: 'Home Page',
          slug: '/',
          note: 'Dynamic media categories, genres, and featured listings are wired automatically from Genres & Services.',
          seoTitle: 'Adpinz — Indoor, Outdoor & Digital Advertising Marketplace',
          seoDesc: 'Discover and book hoardings, mall screens, cinema ads, airport digital walls, and digital campaigns across India.',
          seoKeywords: 'outdoor advertising, hoardings, DOOH, mall ads, cinema advertising, adpinz',
          canonical: 'https://adpinz.com/',
          robots: 'index, follow',
          sections: [
            {
              id: 'hero',
              label: 'Hero & Value Pillars',
              fields: [
                { key: 'badgeText', label: 'Eyebrow Badge', type: 'text', value: 'Enterprise Advertising Marketplace' },
                { key: 'heroTitle', label: 'Hero Headline (H1)', type: 'text', value: 'Find Media Rates Across Indoor, Outdoor & Digital' },
                { key: 'heroSubtitle', label: 'Hero Subtitle', type: 'textarea', value: 'Compare verified ad spaces, real-time availability, and transparent rate cards across 14 media genres.' },
                { key: 'ctaLabel', label: 'Primary CTA Label', type: 'text', value: 'Find Media' },
                { key: 'pillar1', label: 'Value Pillar 1', type: 'text', value: '100% Verified Media Owners' },
                { key: 'pillar2', label: 'Value Pillar 2', type: 'text', value: 'Transparent Rate Cards & GST Quotes' },
                { key: 'pillar3', label: 'Value Pillar 3', type: 'text', value: 'Live Site Proof & Campaign Tracking' },
                { key: 'heroImage', label: 'Hero Showcase Image (Upload)', type: 'image', value: '/images/home_hero_billboard.jpg' }
              ]
            },
            {
              id: 'workflow',
              label: 'Platform Walkthrough & 3-Step Workflow',
              fields: [
                { key: 'sectionTitle', label: 'Section Heading', type: 'text', value: 'Plan, Book & Track Your Campaign in 3 Steps' },
                { key: 'sectionSubtitle', label: 'Section Subtitle', type: 'textarea', value: 'From media discovery to live site-proof monitoring, everything runs in one unified workflow.' },
                { key: 'step1Title', label: 'Step 1 Title', type: 'text', value: '1. Discover & Compare Media' },
                { key: 'step1Desc', label: 'Step 1 Description', type: 'text', value: 'Filter by city, genre, traffic impressions, and budget.' },
                { key: 'step2Title', label: 'Step 2 Title', type: 'text', value: '2. Lock Dates & Checkout' },
                { key: 'step2Desc', label: 'Step 2 Description', type: 'text', value: 'Add slots to your Campaign Bag and verify mobile at checkout.' },
                { key: 'step3Title', label: 'Step 3 Title', type: 'text', value: '3. Monitor Live Proof' },
                { key: 'step3Desc', label: 'Step 3 Description', type: 'text', value: 'Receive geo-tagged installation photos and campaign reports.' }
              ]
            },
            {
              id: 'whyChoose',
              label: 'Why Choose Adpinz',
              fields: [
                { key: 'sectionTitle', label: 'Section Heading', type: 'text', value: 'Why Brands & Agencies Choose Adpinz' },
                { key: 'sectionSubtitle', label: 'Section Subtitle', type: 'textarea', value: 'Built for media buyers who need speed, rate parity, and reliable execution across India.' },
                { key: 'benefit1', label: 'Benefit 1', type: 'text', value: 'Direct-from-owner pricing with zero hidden markups' },
                { key: 'benefit2', label: 'Benefit 2', type: 'text', value: 'Instant availability calendar & slot blocking' },
                { key: 'benefit3', label: 'Benefit 3', type: 'text', value: 'Dedicated media planner support for multi-city buys' },
                { key: 'benefit4', label: 'Benefit 4', type: 'text', value: 'Automated GST invoicing & escrow protection' },
                { key: 'portraitImage', label: 'Why Choose Feature Image (Upload)', type: 'image', value: '/images/home_why_choose_portrait.jpg' }
              ]
            },
            {
              id: 'reach',
              label: 'Pan-India Reach & Partners',
              fields: [
                { key: 'sectionTitle', label: 'Section Heading', type: 'text', value: 'Pan-India Media Network' },
                { key: 'citiesCount', label: 'Cities Covered', type: 'text', value: '48+ Cities' },
                { key: 'mediaOwnersCount', label: 'Verified Media Owners', type: 'text', value: '320+ Partners' },
                { key: 'brandsServedCount', label: 'Brands Served', type: 'text', value: '1,400+ Campaigns' },
                { key: 'summaryText', label: 'Network Summary', type: 'textarea', value: 'Spanning metro arterials, airports, multiplexes, corporate parks, and hyperlocal digital channels.' }
              ]
            },
            {
              id: 'gallery',
              label: 'Media Showcase Gallery',
              fields: [
                { key: 'sectionTitle', label: 'Section Heading', type: 'text', value: 'High-Impact Campaigns in Action' },
                { key: 'sectionSubtitle', label: 'Section Subtitle', type: 'text', value: 'Real outdoor, transit, cinema, and DOOH placements executed through Adpinz.' },
                { key: 'ctaLabel', label: 'Gallery CTA Label', type: 'text', value: 'Explore All Placements' }
              ]
            },
            {
              id: 'testimonials',
              label: 'Client Testimonials',
              fields: [
                { key: 'sectionTitle', label: 'Section Heading', type: 'text', value: 'Trusted by Growth & Media Teams' },
                { key: 'quote1Author', label: 'Testimonial 1 Author', type: 'text', value: 'Ananya Rao — Head of Brand, FinServe India' },
                { key: 'quote1Text', label: 'Testimonial 1 Quote', type: 'textarea', value: 'Adpinz cut our Hyderabad hoarding booking cycle from 10 days to under 4 hours with clear rate cards.' },
                { key: 'quote2Author', label: 'Testimonial 2 Author', type: 'text', value: 'Rohan Mehta — Media Director, Orbit Agencies' },
                { key: 'quote2Text', label: 'Testimonial 2 Quote', type: 'textarea', value: 'Having airport, cinema, and outdoor inventory in one bag with live site proof is a game changer.' }
              ]
            },
            {
              id: 'contactBlock',
              label: 'Get In Touch',
              fields: [
                { key: 'sectionTitle', label: 'Section Heading', type: 'text', value: 'Need a Custom Multi-City Media Plan?' },
                { key: 'sectionSubtitle', label: 'Section Subtitle', type: 'textarea', value: 'Share your target cities, budget, and timeline—our media desk responds within 2 hours.' },
                { key: 'deskPhone', label: 'Media Desk Phone', type: 'text', value: '+91 800-555-0192' },
                { key: 'deskEmail', label: 'Media Desk Email', type: 'text', value: 'planner@adpinz.com' },
                { key: 'ctaLabel', label: 'CTA Button Label', type: 'text', value: 'Request Custom Plan' }
              ]
            },
            {
              id: 'blog',
              label: 'Latest Insights / Blog',
              fields: [
                { key: 'sectionTitle', label: 'Section Heading', type: 'text', value: 'Media Planning Insights' },
                { key: 'sectionSubtitle', label: 'Section Subtitle', type: 'text', value: 'Benchmarks, OOH reach guides, and seasonal rate trends.' },
                { key: 'featuredPostTitle', label: 'Featured Article Title', type: 'text', value: '2026 OOH & DOOH Rate Benchmark Across Top 8 Indian Metros' },
                { key: 'featuredPostExcerpt', label: 'Featured Article Excerpt', type: 'textarea', value: 'How arterial digital billboards and airport lounges are shifting festive media allocations.' }
              ]
            },
            {
              id: 'newsletter',
              label: 'Newsletter Block',
              fields: [
                { key: 'sectionTitle', label: 'Section Heading', type: 'text', value: 'Get Weekly Rate Drops & New Inventory Alerts' },
                { key: 'sectionSubtitle', label: 'Section Subtitle', type: 'text', value: 'Curated prime slots and seasonal discounts delivered every Tuesday.' },
                { key: 'inputPlaceholder', label: 'Email Input Placeholder', type: 'text', value: 'Enter your work email' },
                { key: 'ctaLabel', label: 'Subscribe Button Label', type: 'text', value: 'Subscribe' }
              ]
            }
          ]
        },
        services: {
          name: 'Explore Services Page',
          slug: '/services',
          note: 'Service categories, 14 media genres, and independent genre filters are wired dynamically from Genres & Services.',
          seoTitle: 'Adpinz — Explore our services & Book Online',
          seoDesc: 'Compare rates and book Outdoor, Indoor, Digital, Airport, Cinema, Influencer, CTV, and Radio advertising online.',
          seoKeywords: 'media rates, book hoarding online, airport ads, cinema ads',
          canonical: 'https://adpinz.com/services',
          robots: 'index, follow',
          sections: [
            {
              id: 'header',
              label: 'Directory Intro & Search Banner',
              fields: [
                { key: 'badgeText', label: 'Count / Status Badge', type: 'text', value: 'Verified Media Directory' },
                { key: 'heroTitle', label: 'Page Title (H1)', type: 'text', value: 'Explore our services' },
                { key: 'heroSubtitle', label: 'Page Subtitle', type: 'textarea', value: 'Filter by service category or any of the 14 media genres configured in Super Admin.' },
                { key: 'ctaLabel', label: 'Primary Action Label', type: 'text', value: 'Book Online' }
              ]
            },
            {
              id: 'filters',
              label: 'Filter Sidebar & Genre Strip Copy',
              fields: [
                { key: 'sidebarHeading', label: 'Filter Sidebar Heading', type: 'text', value: 'Refine Media Options' },
                { key: 'clearLabel', label: 'Reset Filters Label', type: 'text', value: 'Reset All' },
                { key: 'dynamicNotice', label: 'Dynamic Filter Notice', type: 'text', value: 'Filters adapt automatically to the selected media genre.' }
              ]
            },
            {
              id: 'plannerBanner',
              label: 'Need Help Planning? Banner',
              fields: [
                { key: 'bannerTitle', label: 'Banner Heading', type: 'text', value: 'Not sure which media mix fits your budget?' },
                { key: 'bannerSubtitle', label: 'Banner Subtitle', type: 'text', value: 'Talk to an Adpinz media strategist for a custom city-wise split.' },
                { key: 'ctaLabel', label: 'Banner CTA Label', type: 'text', value: 'Get Free Media Plan' }
              ]
            },
            {
              id: 'faq',
              label: 'Rate Card & Booking FAQ',
              fields: [
                { key: 'sectionTitle', label: 'FAQ Heading', type: 'text', value: 'Frequently Asked Questions' },
                { key: 'q1Title', label: 'Question 1', type: 'text', value: 'Are mounting and printing charges included?' },
                { key: 'q1Answer', label: 'Answer 1', type: 'textarea', value: 'Each listing clearly separates monthly media rental from one-time printing & mounting fees.' },
                { key: 'q2Title', label: 'Question 2', type: 'text', value: 'Can I request a formal GST quotation before paying?' },
                { key: 'q2Answer', label: 'Answer 2', type: 'textarea', value: 'Yes, add slots to your Campaign Bag and choose Request Formal Quote at checkout.' }
              ]
            }
          ]
        },
        detail: {
          name: 'Media Detail Page',
          slug: '/media/:slug',
          note: 'Inventory specs, pricing, and availability dates are loaded dynamically per listing.',
          seoTitle: 'Media Detail & Ad Options | Adpinz',
          seoDesc: 'Inspect dimensions, reach, and rate cards before adding media slots to your campaign bag.',
          seoKeywords: 'media detail, rate card, ad options',
          canonical: 'https://adpinz.com/media',
          robots: 'index, follow',
          sections: [
            {
              id: 'header',
              label: 'Media Header & Verification Badge',
              fields: [
                { key: 'badgeText', label: 'Verification Badge', type: 'text', value: 'Verified Inventory' },
                { key: 'heroTitle', label: 'Default Fallback Title', type: 'text', value: 'Necklace Road Junction LED Hoarding' },
                { key: 'heroSubtitle', label: 'Overview Subtitle', type: 'textarea', value: 'Verified traffic metrics, illumination specs, and instant slot booking.' },
                { key: 'ctaLabel', label: 'Add to Bag CTA', type: 'text', value: 'Add to Campaign Bag' }
              ]
            },
            {
              id: 'aboutSpace',
              label: 'About This Media Space',
              fields: [
                { key: 'sectionTitle', label: 'Section Heading', type: 'text', value: 'About This Media Space' },
                { key: 'dimensionsLabel', label: 'Dimensions Field Label', type: 'text', value: 'Display Dimensions' },
                { key: 'illuminationLabel', label: 'Illumination Field Label', type: 'text', value: 'Lighting / Format' },
                { key: 'trafficLabel', label: 'Reach Field Label', type: 'text', value: 'Est. Daily Impressions' }
              ]
            },
            {
              id: 'adOptions',
              label: 'Top Choice Ad Options',
              fields: [
                { key: 'sectionTitle', label: 'Section Heading', type: 'text', value: 'Top Choice Ad Options' },
                { key: 'bookingNote', label: 'Minimum Duration Note', type: 'text', value: 'Minimum booking duration is 15 days unless specified.' }
              ]
            },
            {
              id: 'assistance',
              label: 'Confused? We Can Help',
              fields: [
                { key: 'assistTitle', label: 'Assistance Box Title', type: 'text', value: 'Confused? We can help' },
                { key: 'assistSubtitle', label: 'Assistance Box Subtitle', type: 'text', value: 'Our operations team can share recent daytime & night shots.' },
                { key: 'ctaLabel', label: 'Assistance CTA', type: 'text', value: 'Request Site Photos' }
              ]
            },
            {
              id: 'demographics',
              label: 'Audience Demographics & Traffic',
              fields: [
                { key: 'sectionTitle', label: 'Section Heading', type: 'text', value: 'Audience Demographics & Traffic Analytics' },
                { key: 'summaryNote', label: 'Analytics Summary Note', type: 'text', value: 'Verified weekday and weekend commuter traffic breakdown.' }
              ]
            },
            {
              id: 'pricing',
              label: 'Advertising Cost & Rate Card',
              fields: [
                { key: 'rateCardHeading', label: 'Rate Card Heading', type: 'text', value: 'Advertising Cost & Rate Card' },
                { key: 'gstNotice', label: 'GST Notice', type: 'text', value: '18% GST applies on final invoice.' },
                { key: 'mountingFeeNote', label: 'Production Fee Note', type: 'text', value: 'Flex printing & mounting billed once per creative change.' }
              ]
            },
            {
              id: 'related',
              label: 'Related Media Opportunities',
              fields: [
                { key: 'sectionTitle', label: 'Section Heading', type: 'text', value: 'Related Media Opportunities' }
              ]
            }
          ]
        },
        cart: {
          name: 'Campaign Bag & Checkout',
          slug: '/cart',
          note: 'Selected cart line items and totals are calculated dynamically from the user session.',
          seoTitle: 'Campaign Cart (Your Bag) | Adpinz',
          seoDesc: 'Review selected advertising slots and complete your booking.',
          seoKeywords: 'campaign cart, ad checkout',
          canonical: 'https://adpinz.com/cart',
          robots: 'noindex, follow',
          sections: [
            {
              id: 'header',
              label: 'Bag Header & Summary',
              fields: [
                { key: 'badgeText', label: 'Status Badge', type: 'text', value: 'GST Invoice Ready' },
                { key: 'heroTitle', label: 'Page Title', type: 'text', value: 'Campaign Cart' },
                { key: 'heroSubtitle', label: 'Subtitle', type: 'textarea', value: 'Verify your mobile number at checkout to confirm your booking or request a formal GST quote.' },
                { key: 'ctaLabel', label: 'Checkout CTA Label', type: 'text', value: 'Proceed to Checkout' }
              ]
            },
            {
              id: 'paymentHelp',
              label: 'Payment Help Card',
              fields: [
                { key: 'helpTitle', label: 'Payment Help Heading', type: 'text', value: 'Payment Help' },
                { key: 'helpSubtitle', label: 'Payment Help Description', type: 'text', value: 'Need NEFT/RTGS, PO billing, or split milestone invoicing? Our desk can assist.' }
              ]
            },
            {
              id: 'campaignValue',
              label: 'Campaign Value & GST Summary',
              fields: [
                { key: 'gstHeading', label: 'Summary Heading', type: 'text', value: 'Campaign Value' },
                { key: 'gstDescription', label: 'GST Description', type: 'text', value: 'Includes 10% platform bundle discount & 18% GST calculation.' }
              ]
            },
            {
              id: 'mobileVerify',
              label: 'Checkout Mobile Verification',
              fields: [
                { key: 'verifyTitle', label: 'Verification Heading', type: 'text', value: 'Verify Mobile Number' },
                { key: 'verifySubtitle', label: 'Verification Helper Text', type: 'textarea', value: 'Even if you signed in with Email or Google, a verified mobile number is required for site-proof alerts and booking confirmation.' },
                { key: 'otpButtonLabel', label: 'OTP Button Label', type: 'text', value: 'Send OTP' }
              ]
            },
            {
              id: 'addSpace',
              label: 'Add to Your Media Space',
              fields: [
                { key: 'sectionTitle', label: 'Modal / Section Heading', type: 'text', value: 'Add to your media space' },
                { key: 'ctaLabel', label: 'Submit Button Label', type: 'text', value: 'Create & Submit Campaign' }
              ]
            }
          ]
        },
        campaigns: {
          name: 'My Campaigns (Advertiser)',
          slug: '/campaigns',
          note: 'Active campaign rows and geo-tagged proof images load dynamically for logged-in advertisers with active bookings.',
          seoTitle: 'My Campaigns & Site Proof | Adpinz',
          seoDesc: 'Track active advertising campaigns, mounting status, and geo-tagged site proof.',
          seoKeywords: 'my campaigns, site proof, advertiser dashboard',
          canonical: 'https://adpinz.com/campaigns',
          robots: 'noindex, follow',
          sections: [
            {
              id: 'header',
              label: 'Campaigns Header',
              fields: [
                { key: 'badgeText', label: 'Dashboard Badge', type: 'text', value: 'Live Campaign Monitor' },
                { key: 'heroTitle', label: 'Page Title', type: 'text', value: 'My Active Campaigns' },
                { key: 'heroSubtitle', label: 'Subtitle', type: 'text', value: 'View mounting schedules, live site-proof photos, and GST invoices.' },
                { key: 'ctaLabel', label: 'New Campaign CTA', type: 'text', value: 'Book More Media' }
              ]
            },
            {
              id: 'emptyState',
              label: 'No Active Campaigns State',
              fields: [
                { key: 'emptyTitle', label: 'Empty State Heading', type: 'text', value: 'No Active Campaigns Yet' },
                { key: 'emptySubtitle', label: 'Empty State Message', type: 'textarea', value: 'Your advertiser dashboard activates automatically once your first media booking is confirmed.' },
                { key: 'emptyCtaLabel', label: 'Empty State CTA', type: 'text', value: 'Explore Media Inventory' }
              ]
            },
            {
              id: 'proofNotice',
              label: 'Site Proof & Monitoring Note',
              fields: [
                { key: 'proofHeading', label: 'Proof Policy Heading', type: 'text', value: '48-Hour Proof Guarantee' },
                { key: 'proofDescription', label: 'Proof Policy Text', type: 'text', value: 'Media owners upload timestamped installation photos within 48 hours of campaign start.' }
              ]
            }
          ]
        },
        login: {
          name: 'Passwordless Login',
          slug: '/login',
          note: 'Supports Email OTP and Google Sign-In without password or forgot-password flows.',
          seoTitle: 'Login | Adpinz',
          seoDesc: 'Passwordless Email OTP and Google sign-in for advertisers, agencies, and media owners.',
          seoKeywords: 'adpinz login, email otp',
          canonical: 'https://adpinz.com/login',
          robots: 'noindex, follow',
          sections: [
            {
              id: 'authCard',
              label: 'Login Card & Background',
              fields: [
                { key: 'badgeText', label: 'Badge Text', type: 'text', value: 'Passwordless Sign In' },
                { key: 'heroTitle', label: 'Card Heading', type: 'text', value: 'Welcome to Adpinz' },
                { key: 'heroSubtitle', label: 'Card Subtitle', type: 'text', value: 'Sign in with an Email OTP or Google—no password needed.' },
                { key: 'ctaLabel', label: 'Email OTP Button', type: 'text', value: 'Send Email OTP' },
                { key: 'googleBtnLabel', label: 'Google Button Label', type: 'text', value: 'Continue with Google' }
              ]
            },
            {
              id: 'trustNote',
              label: 'Passwordless Security Note',
              fields: [
                { key: 'securityTitle', label: 'Security Note Title', type: 'text', value: 'One-Tap Role Routing' },
                { key: 'securityText', label: 'Security Note Body', type: 'text', value: 'After signing in, choose your profile type to open your Advertiser, Agency, Provider, or Admin workspace.' }
              ]
            }
          ]
        },
        role: {
          name: 'Select Profile & Role',
          slug: '/auth/role',
          note: 'Role permissions and feature flags are controlled from Roles & Features.',
          seoTitle: 'Select Profile Type & Role | Adpinz',
          seoDesc: 'Choose your workspace role after login: Advertiser, Agency, Service Provider, or Super Admin.',
          seoKeywords: 'profile type, role selection, adpinz',
          canonical: 'https://adpinz.com/auth/role',
          robots: 'noindex, follow',
          sections: [
            {
              id: 'roleHeader',
              label: 'Role Selection Header',
              fields: [
                { key: 'badgeText', label: 'Step Badge', type: 'text', value: 'Step 2 of 2' },
                { key: 'heroTitle', label: 'Heading', type: 'text', value: 'Select Your Profile Type & Role' },
                { key: 'heroSubtitle', label: 'Subtitle', type: 'text', value: 'We tailor your dashboard and tools based on how you use Adpinz.' },
                { key: 'ctaLabel', label: 'Continue Button', type: 'text', value: 'Continue to Workspace' }
              ]
            },
            {
              id: 'roleCards',
              label: 'Role Card Descriptions',
              fields: [
                { key: 'advertiserDesc', label: 'Advertiser / Brand Description', type: 'text', value: 'Discover media, compare rates, book slots, and track site proof.' },
                { key: 'agencyDesc', label: 'Media Agency Description', type: 'text', value: 'Manage multi-client campaigns, bulk quotes, and GST billing.' },
                { key: 'providerDesc', label: 'Media Owner / Provider Description', type: 'text', value: 'List hoardings & screens, manage bookings, and upload site proof.' }
              ]
            }
          ]
        },
        about: {
          name: 'About Adpinz',
          slug: '/about',
          note: 'Static editorial page rendered on the public website.',
          seoTitle: 'About Us — India’s Advertising Marketplace | Adpinz',
          seoDesc: 'Learn how Adpinz connects brands and agencies with verified indoor, outdoor, and digital media owners.',
          seoKeywords: 'about adpinz, advertising marketplace india',
          canonical: 'https://adpinz.com/about',
          robots: 'index, follow',
          sections: [
            {
              id: 'story',
              label: 'Our Story & Mission',
              fields: [
                { key: 'badgeText', label: 'Eyebrow Badge', type: 'text', value: 'About Adpinz' },
                { key: 'heroTitle', label: 'Page Headline (H1)', type: 'text', value: 'Making Offline & Digital Media Buying Transparent' },
                { key: 'heroSubtitle', label: 'Subtitle', type: 'text', value: 'Built to give every brand instant access to verified media rate cards across India.' },
                { key: 'missionStatement', label: 'Mission Statement', type: 'textarea', value: 'Adpinz eliminates opaque broker chains by connecting advertisers directly with verified media owners, backed by live availability and geo-tagged proof.' }
              ]
            },
            {
              id: 'metrics',
              label: 'Marketplace Milestones',
              fields: [
                { key: 'citiesLabel', label: 'Cities Milestone', type: 'text', value: '48+ Indian Cities' },
                { key: 'screensLabel', label: 'Inventory Milestone', type: 'text', value: '12,000+ Verified Ad Spaces' },
                { key: 'agenciesLabel', label: 'Partner Milestone', type: 'text', value: '320+ Media Owners & Agencies' }
              ]
            },
            {
              id: 'leadership',
              label: 'Partnerships CTA',
              fields: [
                { key: 'sectionTitle', label: 'CTA Heading', type: 'text', value: 'Partner With Adpinz' },
                { key: 'sectionBody', label: 'CTA Body', type: 'text', value: 'Own hoardings, mall screens, or digital inventory? Join our verified supplier network.' },
                { key: 'ctaLabel', label: 'CTA Button', type: 'text', value: 'List Your Inventory' }
              ]
            }
          ]
        },
        contact: {
          name: 'Contact & Media Desk',
          slug: '/contact',
          note: 'Contact form submissions route to the Super Admin & Media Desk queue.',
          seoTitle: 'Contact Us & Media Desk | Adpinz',
          seoDesc: 'Reach the Adpinz media planning desk, provider onboarding team, or enterprise support.',
          seoKeywords: 'contact adpinz, media planner phone, adpinz support',
          canonical: 'https://adpinz.com/contact',
          robots: 'index, follow',
          sections: [
            {
              id: 'contactHero',
              label: 'Contact Header',
              fields: [
                { key: 'badgeText', label: 'Eyebrow Badge', type: 'text', value: '24x7 Campaign Desk' },
                { key: 'heroTitle', label: 'Page Title (H1)', type: 'text', value: 'Talk to Our Media Planning Desk' },
                { key: 'heroSubtitle', label: 'Subtitle', type: 'text', value: 'Get help with multi-city campaigns, custom quotes, or provider KYC onboarding.' },
                { key: 'ctaLabel', label: 'Form Submit Label', type: 'text', value: 'Send Message' }
              ]
            },
            {
              id: 'offices',
              label: 'Office & Support Channels',
              fields: [
                { key: 'hqAddress', label: 'HQ Address', type: 'textarea', value: 'Level 8, Trendz Orbit, Hitech City Main Road, Hyderabad, Telangana 500081' },
                { key: 'supportHours', label: 'Support Hours', type: 'text', value: 'Mon – Sat, 9:00 AM to 8:00 PM IST' },
                { key: 'enterpriseEmail', label: 'Enterprise Email', type: 'text', value: 'enterprise@adpinz.com' },
                { key: 'deskPhone', label: 'Desk Phone', type: 'text', value: '+91 800-555-0192' }
              ]
            }
          ]
        },
        terms: {
          name: 'Terms of Service',
          slug: '/terms',
          note: 'Legal policy text displayed on /terms.',
          seoTitle: 'Terms of Service | Adpinz',
          seoDesc: 'Terms governing media bookings, cancellations, escrow payouts, and GST invoicing on Adpinz.',
          seoKeywords: 'adpinz terms, booking policy',
          canonical: 'https://adpinz.com/terms',
          robots: 'index, follow',
          sections: [
            {
              id: 'termsHeader',
              label: 'Terms Header & Effective Date',
              fields: [
                { key: 'badgeText', label: 'Legal Badge', type: 'text', value: 'Legal & Compliance' },
                { key: 'heroTitle', label: 'Page Title (H1)', type: 'text', value: 'Terms of Service' },
                { key: 'heroSubtitle', label: 'Summary', type: 'text', value: 'Rules and commitments for advertisers, agencies, and media owners using Adpinz.' },
                { key: 'effectiveDate', label: 'Effective Date', type: 'text', value: 'Last Updated: December 1, 2026' }
              ]
            },
            {
              id: 'termsClauses',
              label: 'Booking, Cancellation & Escrow Clauses',
              fields: [
                { key: 'bookingClause', label: 'Booking Confirmation Clause', type: 'textarea', value: 'Slot reservations are locked upon mobile OTP verification and advance payment or approved enterprise PO.' },
                { key: 'cancellationClause', label: 'Cancellation & Refund Clause', type: 'textarea', value: 'Cancellations made 7+ days prior to campaign start receive a full refund minus printing costs already incurred.' },
                { key: 'gstClause', label: 'Tax & Invoicing Clause', type: 'textarea', value: 'All media rentals and mounting services attract 18% GST as per Indian tax regulations.' }
              ]
            }
          ]
        },
        privacy: {
          name: 'Privacy Policy',
          slug: '/privacy',
          note: 'Privacy & data handling disclosures displayed on /privacy.',
          seoTitle: 'Privacy Policy | Adpinz',
          seoDesc: 'How Adpinz handles email OTPs, mobile verification, analytics cookies, and campaign data.',
          seoKeywords: 'adpinz privacy policy, data protection',
          canonical: 'https://adpinz.com/privacy',
          robots: 'index, follow',
          sections: [
            {
              id: 'privacyHeader',
              label: 'Privacy Header & Effective Date',
              fields: [
                { key: 'badgeText', label: 'Legal Badge', type: 'text', value: 'Data Protection' },
                { key: 'heroTitle', label: 'Page Title (H1)', type: 'text', value: 'Privacy Policy' },
                { key: 'heroSubtitle', label: 'Summary', type: 'text', value: 'How we collect, verify, and protect your account and campaign information.' },
                { key: 'effectiveDate', label: 'Effective Date', type: 'text', value: 'Last Updated: December 1, 2026' }
              ]
            },
            {
              id: 'privacyClauses',
              label: 'Data, OTP & Cookie Clauses',
              fields: [
                { key: 'dataCollection', label: 'Account Data Clause', type: 'textarea', value: 'We collect your email address for passwordless login and your mobile number strictly at checkout for booking verification.' },
                { key: 'otpPrivacy', label: 'OTP & Google Auth Clause', type: 'textarea', value: 'Authentication tokens and one-time codes are encrypted in transit and never shared with third-party brokers.' },
                { key: 'cookieNotice', label: 'Analytics & Cookies Clause', type: 'textarea', value: 'Essential session cookies keep your Campaign Bag intact; optional analytics scripts are managed via Super Admin.' }
              ]
            }
          ]
        }
      };

      const footerScripts = [
        { id: 'ga4', name: 'Google Analytics 4 (GA4)', placement: 'Head', trackingId: 'G-ADPINZ9042', active: true },
        { id: 'gtm', name: 'Google Tag Manager', placement: 'Head + Body', trackingId: 'GTM-K94ADZ', active: true },
        { id: 'meta', name: 'Meta Conversion Pixel', placement: 'Footer', trackingId: '982341002391', active: true },
        { id: 'chat', name: 'Campaign Desk Live Chat', placement: 'Footer', trackingId: 'widget_adpinz_v2', active: true }
      ];

      let activePageKey = 'home';
      let activeSectionId = 'hero';

      function showToast(msg) {
        const toast = document.getElementById('cms-toast');
        const msgEl = document.getElementById('cms-toast-msg');
        if (!toast || !msgEl) return;
        msgEl.textContent = msg;
        toast.hidden = false;
        clearTimeout(window.__cmsTimer);
        window.__cmsTimer = setTimeout(function () { toast.hidden = true; }, 2800);
      }

      function escapeAttr(str) {
        return String(str == null ? '' : str)
          .replace(/&/g, '&amp;')
          .replace(/"/g, '&quot;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;');
      }

      function updateTotalCounts() {
        const pageKeys = Object.keys(pagesData);
        const totalSections = pageKeys.reduce(function (sum, k) {
          return sum + (pagesData[k].sections ? pagesData[k].sections.length : 0);
        }, 0);
        const badge = document.getElementById('cms-total-sections-badge');
        if (badge) badge.textContent = totalSections + ' Sections';
        const kpiPages = document.getElementById('kpi-pages');
        if (kpiPages) kpiPages.textContent = String(pageKeys.length).padStart(2, '0');
        const kpiSeo = document.getElementById('kpi-seo');
        if (kpiSeo) kpiSeo.textContent = String(pageKeys.length).padStart(2, '0');
      }

      function renderPageList() {
        const list = document.getElementById('cms-page-list');
        if (!list) return;
        list.innerHTML = Object.keys(pagesData).map(function (key) {
          const p = pagesData[key];
          const active = key === activePageKey;
          const secCount = p.sections ? p.sections.length : 0;
          return '<button type="button" data-cms-page="' + key + '" class="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded border text-left transition-colors ' + (active ? 'bg-adpinz-yellow-soft border-adpinz-yellow text-on-surface font-semibold' : 'bg-surface border-border text-on-surface-muted hover:text-on-surface hover:bg-surface-subtle') + '">' +
            '<div class="min-w-0"><p class="font-label text-label-md text-on-surface truncate">' + p.name + '</p><p class="font-caption text-caption text-on-surface-muted">' + p.slug + '</p></div>' +
            '<span class="inline-flex items-center gap-1 shrink-0">' +
              '<span class="px-2 py-0.5 rounded-full bg-surface-subtle border border-border font-caption text-caption text-on-surface-muted tabular-nums">' + secCount + '</span>' +
              '<span class="material-symbols-outlined text-[18px]">chevron_right</span>' +
            '</span>' +
          '</button>';
        }).join('');
      }

      function renderSectionPills() {
        const container = document.getElementById('cms-section-pills');
        const p = pagesData[activePageKey];
        if (!container || !p || !p.sections) return;
        container.innerHTML = p.sections.map(function (sec) {
          const active = sec.id === activeSectionId;
          return '<button type="button" data-cms-section="' + sec.id + '" class="inline-flex items-center gap-1.5 h-8 px-3 rounded-full border font-label text-label-sm transition-colors ' +
            (active ? 'bg-sidebar-bg text-adpinz-yellow border-sidebar-bg' : 'bg-surface-subtle text-on-surface-muted border-border hover:text-on-surface hover:bg-surface') + '">' +
            '<span>' + sec.label + '</span>' +
          '</button>';
        }).join('');
      }

      function renderSectionFields() {
        const p = pagesData[activePageKey];
        const container = document.getElementById('cms-section-fields');
        if (!p || !container) return;

        document.getElementById('cms-page-editor-title').textContent = p.name + ' — All Sections (' + p.sections.length + ')';
        const noteEl = document.getElementById('cms-page-editor-note');
        if (noteEl) {
          noteEl.innerHTML = escapeAttr(p.note) + ' <a href="/admin/catalog" class="underline text-on-surface font-medium">Manage Genres &amp; Services</a>.';
        }

        const sec = p.sections.find(function (s) { return s.id === activeSectionId; }) || p.sections[0];
        if (!sec) return;
        activeSectionId = sec.id;

        container.innerHTML = '<div class="rounded-md border border-border-subtle bg-surface-subtle/50 p-4 space-y-4">' +
          '<div class="flex items-center justify-between gap-2 pb-2 border-b border-border-subtle">' +
            '<h3 class="font-title text-title-md text-on-surface">' + escapeAttr(sec.label) + '</h3>' +
            '<span class="font-caption text-caption text-on-surface-muted">' + sec.fields.length + ' editable fields</span>' +
          '</div>' +
          '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
          sec.fields.map(function (f) {
            const fullWidth = f.type === 'textarea' || f.type === 'image' || f.key === 'heroTitle' || f.key === 'sectionTitle' || f.key === 'missionStatement';
            const inputId = 'cms-field-' + f.key;
            let control = '';
            if (f.type === 'image') {
              const hasImg = Boolean(f.value);
              const fileName = hasImg ? (f.value.startsWith('data:') ? 'Uploaded custom image' : f.value.split('/').pop()) : 'No image uploaded';
              control = '<div class="flex flex-wrap items-center justify-between gap-3 p-3 rounded-lg border border-dashed border-border bg-surface">' +
                '<div class="flex items-center gap-3 min-w-0">' +
                  '<div class="w-16 h-12 rounded-md border border-border bg-surface-subtle flex items-center justify-center overflow-hidden shrink-0">' +
                    (hasImg
                      ? '<img id="' + inputId + '-preview" src="' + escapeAttr(f.value) + '" alt="' + escapeAttr(f.label) + '" class="w-full h-full object-cover" />'
                      : '<span class="material-symbols-outlined text-[22px] text-on-surface-muted" aria-hidden="true">image</span>') +
                  '</div>' +
                  '<div class="min-w-0">' +
                    '<p id="' + inputId + '-name" class="font-label text-label-md text-on-surface truncate">' + escapeAttr(fileName) + '</p>' +
                    '<p class="font-caption text-caption text-on-surface-muted">Upload JPG, PNG, or WebP from your device</p>' +
                  '</div>' +
                '</div>' +
                '<div class="flex items-center gap-2 shrink-0">' +
                  '<label class="inline-flex items-center gap-1.5 h-9 px-3 rounded border border-border bg-surface-subtle hover:bg-adpinz-yellow-soft hover:border-adpinz-yellow font-label text-label-sm text-on-surface cursor-pointer transition-colors">' +
                    '<span class="material-symbols-outlined text-[16px]" aria-hidden="true">upload</span>' +
                    '<span>Upload Image</span>' +
                    '<input type="file" accept="image/*" data-cms-image-upload="' + f.key + '" class="sr-only" />' +
                  '</label>' +
                  '<button type="button" data-cms-image-clear="' + f.key + '" class="h-9 px-2.5 rounded border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-on-surface-muted hover:text-danger transition-colors">Remove</button>' +
                '</div>' +
                '<input id="' + inputId + '" data-cms-field-key="' + f.key + '" type="hidden" value="' + escapeAttr(f.value) + '" />' +
              '</div>';
            } else if (f.type === 'textarea') {
              control = '<textarea id="' + inputId + '" data-cms-field-key="' + f.key + '" rows="2" class="w-full rounded border-border bg-surface font-body text-body-sm text-on-surface">' + escapeAttr(f.value) + '</textarea>';
            } else {
              control = '<input id="' + inputId + '" data-cms-field-key="' + f.key + '" type="text" value="' + escapeAttr(f.value) + '" class="w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface" />';
            }
            return '<div class="space-y-1.5 ' + (fullWidth ? 'md:col-span-2' : '') + '">' +
              '<label for="' + inputId + '" class="block font-label text-label-md text-on-surface">' + escapeAttr(f.label) + '</label>' +
              control +
            '</div>';
          }).join('') +
          '</div>' +
        '</div>';
      }

      function syncSectionFieldsToData() {
        const p = pagesData[activePageKey];
        if (!p || !p.sections) return;
        const sec = p.sections.find(function (s) { return s.id === activeSectionId; });
        if (!sec) return;
        document.querySelectorAll('#cms-section-fields [data-cms-field-key]').forEach(function (el) {
          const k = el.getAttribute('data-cms-field-key');
          const field = sec.fields.find(function (f) { return f.key === k; });
          if (field) field.value = el.value;
          if (k === 'heroTitle' || k === 'heroSubtitle' || k === 'badgeText' || k === 'ctaLabel') {
            p[k] = el.value;
          }
        });
      }

      function loadPageEditor() {
        const p = pagesData[activePageKey];
        if (!p || !p.sections || !p.sections.length) return;
        if (!p.sections.some(function (s) { return s.id === activeSectionId; })) {
          activeSectionId = p.sections[0].id;
        }
        renderSectionPills();
        renderSectionFields();
      }

      function populateSeoSelect() {
        const sel = document.getElementById('seo-page-select');
        if (!sel) return;
        sel.innerHTML = Object.keys(pagesData).map(function (key) {
          return '<option value="' + key + '">' + pagesData[key].name + ' (' + pagesData[key].slug + ')</option>';
        }).join('');
      }

      function loadSeoEditor(key) {
        const p = pagesData[key] || pagesData.home;
        document.getElementById('seo-title').value = p.seoTitle;
        document.getElementById('seo-canonical').value = p.canonical;
        document.getElementById('seo-desc').value = p.seoDesc;
        document.getElementById('seo-keywords').value = p.seoKeywords;
        document.getElementById('seo-robots').value = p.robots;
      }

      function renderScripts() {
        const tbody = document.getElementById('scripts-tbody');
        if (!tbody) return;
        tbody.innerHTML = footerScripts.map(function (s, idx) {
          return '<tr>' +
            '<td class="py-3 px-4 font-title text-title-md text-on-surface">' + s.name + '</td>' +
            '<td class="py-3 px-4"><span class="px-2 py-0.5 rounded bg-surface-subtle border border-border font-caption text-caption">' + s.placement + '</span></td>' +
            '<td class="py-3 px-4 font-mono text-body-sm text-on-surface-muted">' + s.trackingId + '</td>' +
            '<td class="py-3 px-4"><button type="button" data-toggle-script="' + idx + '" class="px-2.5 py-0.5 rounded-full font-label text-label-sm ' + (s.active ? 'bg-success-bg text-on-success-bg' : 'bg-surface-subtle text-on-surface-muted border border-border') + '">' + (s.active ? 'Active' : 'Paused') + '</button></td>' +
          '</tr>';
        }).join('');
        const activeCount = footerScripts.filter(function (s) { return s.active; }).length;
        document.getElementById('kpi-scripts').textContent = String(activeCount).padStart(2, '0');
      }

      function saveCms() {
        syncSectionFieldsToData();
        Object.keys(pagesData).forEach(function (k) {
          const p = pagesData[k];
          if (p.sections && p.sections[0]) {
            p.sections[0].fields.forEach(function (f) {
              if (f.key === 'heroTitle' || f.key === 'heroSubtitle' || f.key === 'badgeText' || f.key === 'ctaLabel') {
                p[f.key] = f.value;
              }
            });
          }
        });
        const seoKey = document.getElementById('seo-page-select').value;
        if (pagesData[seoKey]) {
          pagesData[seoKey].seoTitle = document.getElementById('seo-title').value;
          pagesData[seoKey].seoDesc = document.getElementById('seo-desc').value;
          pagesData[seoKey].seoKeywords = document.getElementById('seo-keywords').value;
          pagesData[seoKey].canonical = document.getElementById('seo-canonical').value;
          pagesData[seoKey].robots = document.getElementById('seo-robots').value;
        }
        try {
          localStorage.setItem('adpinz_website_cms_v1', JSON.stringify({
            pages: pagesData,
            header: {
              searchPlaceholder: document.getElementById('hdr-search-ph').value,
              inventoryLabel: document.getElementById('hdr-btn-inventory').value,
              campaignsLabel: document.getElementById('hdr-btn-campaigns').value,
              bagLabel: document.getElementById('hdr-btn-bag').value,
              loginLabel: document.getElementById('hdr-btn-login').value
            },
            footer: {
              bio: document.getElementById('ftr-bio').value,
              phone: document.getElementById('ftr-phone').value,
              email: document.getElementById('ftr-email').value,
              copyright: document.getElementById('ftr-copy').value
            },
            branding: {
              wordmark: document.getElementById('brand-wordmark').value,
              tagline: document.getElementById('brand-tagline').value,
              logoLight: document.getElementById('brand-logo-light').value,
              logoDark: document.getElementById('brand-logo-dark').value,
              favicon: document.getElementById('brand-favicon').value,
              colors: {
                primary: document.getElementById('brand-color-primary').value,
                hover: document.getElementById('brand-color-hover').value,
                dark: document.getElementById('brand-color-dark').value,
                canvas: document.getElementById('brand-color-canvas').value
              },
              fonts: {
                headline: document.getElementById('brand-font-headline').value,
                body: document.getElementById('brand-font-body').value
              },
              companyName: document.getElementById('brand-company-name').value,
              gstin: document.getElementById('brand-gstin').value,
              address: document.getElementById('brand-address').value,
              phone: document.getElementById('brand-phone').value,
              email: document.getElementById('brand-email').value,
              salesEmail: document.getElementById('brand-sales-email').value,
              social: {
                linkedin: document.getElementById('brand-social-linkedin').value,
                instagram: document.getElementById('brand-social-instagram').value,
                x: document.getElementById('brand-social-x').value,
                youtube: document.getElementById('brand-social-youtube').value,
                whatsapp: document.getElementById('brand-social-whatsapp').value
              }
            },
            scripts: footerScripts,
            customFooterScript: document.getElementById('custom-footer-script').value
          }));
        } catch (e) {}
      }

      [
        ['brand-color-primary-picker', 'brand-color-primary'],
        ['brand-color-hover-picker', 'brand-color-hover'],
        ['brand-color-dark-picker', 'brand-color-dark'],
        ['brand-color-canvas-picker', 'brand-color-canvas']
      ].forEach(function (pair) {
        const picker = document.getElementById(pair[0]);
        const text = document.getElementById(pair[1]);
        if (!picker || !text) return;
        picker.addEventListener('input', function () { text.value = picker.value.toUpperCase(); });
        text.addEventListener('input', function () {
          if (/^#[0-9A-Fa-f]{6}$/.test(text.value.trim())) picker.value = text.value.trim();
        });
      });

      document.querySelectorAll('.cms-tab').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const tab = btn.getAttribute('data-cms-tab');
          document.querySelectorAll('.cms-tab').forEach(function (b) {
            const active = b === btn;
            b.setAttribute('aria-selected', String(active));
            b.className = 'cms-tab inline-flex items-center gap-2 h-9 px-4 rounded font-label text-label-md transition-colors ' +
              (active ? 'bg-adpinz-yellow text-on-adpinz-yellow' : 'bg-surface text-on-surface-muted hover:text-on-surface hover:bg-surface-subtle');
          });
          document.getElementById('cms-panel-pages').hidden = tab !== 'pages';
          document.getElementById('cms-panel-branding').hidden = tab !== 'branding';
          document.getElementById('cms-panel-header-footer').hidden = tab !== 'header-footer';
          document.getElementById('cms-panel-seo').hidden = tab !== 'seo';
          document.getElementById('cms-panel-scripts').hidden = tab !== 'scripts';
        });
      });

      document.getElementById('cms-page-list').addEventListener('click', function (e) {
        const btn = e.target.closest('[data-cms-page]');
        if (!btn) return;
        saveCms();
        activePageKey = btn.getAttribute('data-cms-page');
        activeSectionId = pagesData[activePageKey].sections[0].id;
        renderPageList();
        loadPageEditor();
      });

      document.getElementById('cms-section-pills').addEventListener('click', function (e) {
        const btn = e.target.closest('[data-cms-section]');
        if (!btn) return;
        syncSectionFieldsToData();
        activeSectionId = btn.getAttribute('data-cms-section');
        renderSectionPills();
        renderSectionFields();
      });

      document.getElementById('seo-page-select').addEventListener('change', function (e) {
        loadSeoEditor(e.target.value);
      });

      document.getElementById('scripts-tbody').addEventListener('click', function (e) {
        const btn = e.target.closest('[data-toggle-script]');
        if (!btn) return;
        const idx = Number(btn.getAttribute('data-toggle-script'));
        footerScripts[idx].active = !footerScripts[idx].active;
        renderScripts();
        saveCms();
      });

      document.querySelectorAll('[data-brand-upload]').forEach(function (input) {
        input.addEventListener('change', function (e) {
          const file = e.target.files && e.target.files[0];
          if (!file) return;
          const slot = input.getAttribute('data-brand-upload');
          const idPrefix = slot === 'favicon' ? 'brand-favicon' : 'brand-logo-' + slot;
          const reader = new FileReader();
          reader.onload = function (ev) {
            const dataUrl = ev.target.result;
            const hiddenEl = document.getElementById(idPrefix);
            const previewEl = document.getElementById(idPrefix + '-preview');
            const placeholderEl = document.getElementById(idPrefix + '-placeholder');
            const nameEl = document.getElementById(idPrefix + '-name');
            if (hiddenEl) hiddenEl.value = dataUrl;
            if (previewEl) { previewEl.src = dataUrl; previewEl.classList.remove('hidden'); }
            if (placeholderEl) placeholderEl.classList.add('hidden');
            if (nameEl) nameEl.textContent = file.name;
            saveCms();
            showToast(file.name + ' uploaded.');
          };
          reader.readAsDataURL(file);
        });
      });

      document.querySelectorAll('[data-brand-clear]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const slot = btn.getAttribute('data-brand-clear');
          const idPrefix = slot === 'favicon' ? 'brand-favicon' : 'brand-logo-' + slot;
          const hiddenEl = document.getElementById(idPrefix);
          const previewEl = document.getElementById(idPrefix + '-preview');
          const placeholderEl = document.getElementById(idPrefix + '-placeholder');
          const nameEl = document.getElementById(idPrefix + '-name');
          const fileEl = document.getElementById(idPrefix + '-file');
          if (hiddenEl) hiddenEl.value = '';
          if (previewEl) { previewEl.src = ''; previewEl.classList.add('hidden'); }
          if (placeholderEl) placeholderEl.classList.remove('hidden');
          if (nameEl) nameEl.textContent = 'No image uploaded';
          if (fileEl) fileEl.value = '';
          saveCms();
        });
      });

      document.getElementById('cms-section-fields').addEventListener('change', function (e) {
        const input = e.target.closest('[data-cms-image-upload]');
        if (!input) return;
        const file = input.files && input.files[0];
        if (!file) return;
        const key = input.getAttribute('data-cms-image-upload');
        const reader = new FileReader();
        reader.onload = function (ev) {
          const dataUrl = ev.target.result;
          const hiddenEl = document.getElementById('cms-field-' + key);
          if (hiddenEl) hiddenEl.value = dataUrl;
          syncSectionFieldsToData();
          renderSectionFields();
          saveCms();
          showToast(file.name + ' uploaded to section.');
        };
        reader.readAsDataURL(file);
      });

      document.getElementById('cms-section-fields').addEventListener('click', function (e) {
        const btn = e.target.closest('[data-cms-image-clear]');
        if (!btn) return;
        const key = btn.getAttribute('data-cms-image-clear');
        const hiddenEl = document.getElementById('cms-field-' + key);
        if (hiddenEl) hiddenEl.value = '';
        syncSectionFieldsToData();
        renderSectionFields();
        saveCms();
      });

      document.getElementById('publish-cms-btn').addEventListener('click', function () {
        saveCms();
        showToast('All 11 website pages, sections, Branding, Header/Footer, SEO & Scripts published.');
      });

      updateTotalCounts();
      populateSeoSelect();
      renderPageList();
      loadPageEditor();
      loadSeoEditor('home');
      renderScripts();
      saveCms();
    })();
