// Project Detail JavaScript
// Handles dynamic content loading based on URL parameter

// Project Data
const projectsData = {
    'buzzme': {
        title: 'BuzzMe',
        category: 'Mobile App',
        subtitle: 'A revolutionary social networking platform connecting people through shared interests and real-time interactions',
        heroImage: '../../assets/projects/buzzme-hero.jpg',
        platforms: ['iOS', 'Android'],
        problem: 'Traditional social media platforms lack meaningful connections and authentic interactions. Users struggle to find and engage with people who share their genuine interests and passions.',
        solution: 'We developed BuzzMe, an AI-powered social networking app that uses intelligent algorithms to connect users based on shared interests, location, and interaction patterns. Features include real-time chat, interest-based groups, and smart content recommendations.',
        impact: 'Achieved 50,000+ downloads in the first 3 months, with 4.8-star rating on app stores. 75% daily active user rate and average session time of 45 minutes. Featured in App Store\'s "Apps We Love" category.',
        techStack: [
            { name: 'React Native', icon: 'fab fa-react' },
            { name: 'Node.js', icon: 'fab fa-node-js' },
            { name: 'MongoDB', icon: 'fas fa-database' },
            { name: 'Firebase', icon: 'fas fa-fire' },
            { name: 'AWS', icon: 'fab fa-aws' },
            { name: 'Socket.io', icon: 'fas fa-plug' }
        ],
        features: [
            {
                icon: 'fas fa-users',
                title: 'Interest Matching',
                description: 'AI-powered algorithm to connect users with similar interests'
            },
            {
                icon: 'fas fa-comments',
                title: 'Real-time Chat',
                description: 'Instant messaging with multimedia support and group chats'
            },
            {
                icon: 'fas fa-bell',
                title: 'Smart Notifications',
                description: 'Personalized notifications based on user preferences'
            },
            {
                icon: 'fas fa-map-marker-alt',
                title: 'Location-based Discovery',
                description: 'Find and connect with people nearby'
            },
            {
                icon: 'fas fa-lock',
                title: 'Privacy Controls',
                description: 'Advanced privacy settings and data protection'
            },
            {
                icon: 'fas fa-heart',
                title: 'Content Feed',
                description: 'Personalized content feed with smart recommendations'
            },
            {
                icon: 'fas fa-user-circle',
                title: 'Custom Profiles',
                description: 'Rich user profiles with interests and achievements'
            },
            {
                icon: 'fas fa-share-alt',
                title: 'Social Sharing',
                description: 'Easy content sharing across platforms'
            }
        ],
        gallery: [
            '../../assets/projects/buzzme-1.jpg',
            '../../assets/projects/buzzme-2.jpg',
            '../../assets/projects/buzzme-3.jpg',
            '../../assets/projects/buzzme-4.jpg'
        ],
        statistics: [
            { value: '50K+', label: 'Downloads' },
            { value: '4.8', label: 'App Store Rating' },
            { value: '75%', label: 'Daily Active Users' },
            { value: '45min', label: 'Avg Session Time' }
        ],
        testimonial: {
            quote: 'DevZeem transformed our vision into a stunning reality. BuzzMe exceeded all our expectations with its intuitive design and powerful features. The team\'s expertise in mobile development is truly exceptional.',
            name: 'Sarah Johnson',
            position: 'CEO, BuzzMe Inc.'
        }
    },

    'laundramat': {
        title: 'Laundramat',
        category: 'Mobile App',
        subtitle: 'On-demand laundry service app revolutionizing the way people handle their laundry needs',
        heroImage: '../../assets/projects/laundramat-hero.jpg',
        platforms: ['iOS', 'Android'],
        problem: 'Busy professionals and families struggle to find time for laundry. Traditional laundry services lack convenience, transparency, and reliable scheduling options.',
        solution: 'Laundramat is a comprehensive on-demand laundry service platform connecting users with professional laundry services. Features include doorstep pickup/delivery, real-time tracking, flexible scheduling, and quality assurance.',
        impact: '10,000+ active users within 6 months. Processed 100,000+ orders with 95% customer satisfaction rate. Expanded to 5 cities with 200+ partner laundromats. 4.7-star rating across platforms.',
        techStack: [
            { name: 'Flutter', icon: 'fas fa-mobile-alt' },
            { name: 'Python', icon: 'fab fa-python' },
            { name: 'Django', icon: 'fas fa-server' },
            { name: 'PostgreSQL', icon: 'fas fa-database' },
            { name: 'Google Maps', icon: 'fas fa-map' },
            { name: 'Stripe', icon: 'fab fa-cc-stripe' }
        ],
        features: [
            {
                icon: 'fas fa-clock',
                title: 'Flexible Scheduling',
                description: 'Schedule pickup and delivery at your convenience'
            },
            {
                icon: 'fas fa-map-marked-alt',
                title: 'Real-time Tracking',
                description: 'Track your laundry from pickup to delivery'
            },
            {
                icon: 'fas fa-credit-card',
                title: 'Secure Payments',
                description: 'Multiple payment options with secure transactions'
            },
            {
                icon: 'fas fa-star',
                title: 'Quality Assurance',
                description: 'Professional cleaning with satisfaction guarantee'
            },
            {
                icon: 'fas fa-tags',
                title: 'Pricing Calculator',
                description: 'Transparent pricing with instant estimates'
            },
            {
                icon: 'fas fa-history',
                title: 'Order History',
                description: 'Complete history of all your orders'
            },
            {
                icon: 'fas fa-gift',
                title: 'Loyalty Rewards',
                description: 'Earn points and get exclusive discounts'
            },
            {
                icon: 'fas fa-headset',
                title: '24/7 Support',
                description: 'Round-the-clock customer support'
            }
        ],
        gallery: [
            '../../assets/projects/laundramat-1.jpg',
            '../../assets/projects/laundramat-2.jpg',
            '../../assets/projects/laundramat-3.jpg',
            '../../assets/projects/laundramat-4.jpg'
        ],
        statistics: [
            { value: '10K+', label: 'Active Users' },
            { value: '100K+', label: 'Orders Processed' },
            { value: '95%', label: 'Satisfaction Rate' },
            { value: '4.7', label: 'App Rating' }
        ],
        testimonial: {
            quote: 'The team at DevZeem delivered beyond our expectations. The app is beautiful, functional, and our customers love it. Their attention to detail and commitment to quality is outstanding.',
            name: 'Michael Chen',
            position: 'Founder, Laundramat Services'
        }
    },

    'bhookh-lagi': {
        title: 'Bhookh Lagi',
        category: 'Mobile App',
        subtitle: 'Food delivery app connecting hungry customers with their favorite local restaurants',
        heroImage: '../../assets/projects/bhookh-lagi-hero.jpg',
        platforms: ['iOS', 'Android'],
        problem: 'Customers face difficulty discovering local restaurants and placing orders efficiently. Restaurant owners lack a unified platform to reach customers and manage online orders.',
        solution: 'Bhookh Lagi is a comprehensive food delivery platform with real-time order tracking, diverse restaurant options, smart recommendations, and seamless payment integration. Includes separate apps for customers, restaurants, and delivery partners.',
        impact: '25,000+ orders per month across 100+ restaurants. Average delivery time of 30 minutes. 4.6-star rating with 85% repeat customer rate. Helped local restaurants increase revenue by 40%.',
        techStack: [
            { name: 'React Native', icon: 'fab fa-react' },
            { name: 'Node.js', icon: 'fab fa-node-js' },
            { name: 'Express', icon: 'fas fa-server' },
            { name: 'MongoDB', icon: 'fas fa-database' },
            { name: 'Redis', icon: 'fas fa-database' },
            { name: 'Google Maps', icon: 'fas fa-map' }
        ],
        features: [
            {
                icon: 'fas fa-search',
                title: 'Restaurant Discovery',
                description: 'Browse and discover restaurants by cuisine, rating, and location'
            },
            {
                icon: 'fas fa-utensils',
                title: 'Menu Browsing',
                description: 'Detailed menus with photos, prices, and customization options'
            },
            {
                icon: 'fas fa-motorcycle',
                title: 'Live Tracking',
                description: 'Real-time order and delivery tracking'
            },
            {
                icon: 'fas fa-wallet',
                title: 'Multiple Payments',
                description: 'Cash, card, and digital wallet options'
            },
            {
                icon: 'fas fa-percent',
                title: 'Deals & Offers',
                description: 'Exclusive discounts and promotional offers'
            },
            {
                icon: 'fas fa-star-half-alt',
                title: 'Ratings & Reviews',
                description: 'Customer reviews and restaurant ratings'
            },
            {
                icon: 'fas fa-bookmark',
                title: 'Favorites',
                description: 'Save favorite restaurants and quick reorder'
            },
            {
                icon: 'fas fa-phone-alt',
                title: 'Order Support',
                description: 'In-app support and order assistance'
            }
        ],
        gallery: [
            '../../assets/projects/bhookh-lagi-1.jpg',
            '../../assets/projects/bhookh-lagi-2.jpg',
            '../../assets/projects/bhookh-lagi-3.jpg',
            '../../assets/projects/bhookh-lagi-4.jpg'
        ],
        statistics: [
            { value: '25K+', label: 'Monthly Orders' },
            { value: '100+', label: 'Partner Restaurants' },
            { value: '30min', label: 'Avg Delivery Time' },
            { value: '4.6', label: 'App Rating' }
        ],
        testimonial: {
            quote: 'DevZeem built us a world-class food delivery platform. The app is fast, reliable, and our customers love the user experience. Sales have increased significantly since launch.',
            name: 'Priya Sharma',
            position: 'Co-founder, Bhookh Lagi'
        }
    },

    'rapid-estimate': {
        title: 'Rapid Estimate & Design',
        category: 'Web Application',
        subtitle: 'Professional estimating and design software for construction and remodeling contractors',
        heroImage: '../../assets/projects/rapid-estimate-hero.jpg',
        platforms: ['Web'],
        problem: 'Construction contractors spend hours creating estimates manually using spreadsheets. The process is error-prone, unprofessional, and difficult to modify or track.',
        solution: 'Rapid Estimate & Design is a cloud-based platform that streamlines the entire estimation process. Features include drag-and-drop room design, automated calculations, material databases, professional proposal generation, and client collaboration tools.',
        impact: 'Used by 500+ contractors nationwide. Generated $50M+ in project estimates. Reduced estimate creation time by 70%. 4.9-star rating with 92% customer retention rate.',
        techStack: [
            { name: 'React', icon: 'fab fa-react' },
            { name: 'TypeScript', icon: 'fas fa-code' },
            { name: 'Node.js', icon: 'fab fa-node-js' },
            { name: 'PostgreSQL', icon: 'fas fa-database' },
            { name: 'AWS', icon: 'fab fa-aws' },
            { name: 'Canvas API', icon: 'fas fa-paint-brush' }
        ],
        features: [
            {
                icon: 'fas fa-drafting-compass',
                title: 'Visual Room Designer',
                description: 'Drag-and-drop interface to design rooms and spaces'
            },
            {
                icon: 'fas fa-calculator',
                title: 'Auto Calculations',
                description: 'Automatic cost calculations with material pricing'
            },
            {
                icon: 'fas fa-database',
                title: 'Material Library',
                description: 'Comprehensive database of materials and pricing'
            },
            {
                icon: 'fas fa-file-pdf',
                title: 'PDF Proposals',
                description: 'Professional branded proposals and contracts'
            },
            {
                icon: 'fas fa-users',
                title: 'Client Portal',
                description: 'Secure portal for client collaboration'
            },
            {
                icon: 'fas fa-chart-bar',
                title: 'Analytics Dashboard',
                description: 'Track proposals, conversions, and revenue'
            },
            {
                icon: 'fas fa-copy',
                title: 'Template Library',
                description: 'Save and reuse estimate templates'
            },
            {
                icon: 'fas fa-mobile-alt',
                title: 'Mobile Access',
                description: 'Access and create estimates from any device'
            }
        ],
        gallery: [
            '../../assets/projects/rapid-estimate-1.jpg',
            '../../assets/projects/rapid-estimate-2.jpg',
            '../../assets/projects/rapid-estimate-3.jpg',
            '../../assets/projects/rapid-estimate-4.jpg'
        ],
        statistics: [
            { value: '500+', label: 'Active Contractors' },
            { value: '$50M+', label: 'Project Estimates' },
            { value: '70%', label: 'Time Saved' },
            { value: '4.9', label: 'User Rating' }
        ],
        testimonial: {
            quote: 'This software has transformed our business. What used to take me 4-5 hours now takes less than an hour. My proposals look incredibly professional, and my close rate has doubled.',
            name: 'David Martinez',
            position: 'Owner, Premier Remodeling'
        }
    },

    'captain-truck': {
        title: 'The Captain Truck',
        category: 'Mobile & Web App',
        subtitle: 'Comprehensive logistics platform connecting shippers with reliable truck drivers',
        heroImage: '../../assets/projects/captain-truck-hero.jpg',
        platforms: ['iOS', 'Android', 'Web'],
        problem: 'The trucking industry faces inefficiencies in load matching, route optimization, and driver-shipper communication. Small trucking companies struggle with load boards and manual dispatch.',
        solution: 'The Captain Truck is an all-in-one logistics platform featuring intelligent load matching, real-time GPS tracking, automated documentation, payment processing, and driver performance analytics. Separate interfaces for shippers and drivers.',
        impact: '1,000+ registered drivers and 200+ shipping companies. Facilitated 50,000+ successful deliveries. Reduced empty mile driving by 35%. 4.8-star rating with 88% driver satisfaction.',
        techStack: [
            { name: 'React Native', icon: 'fab fa-react' },
            { name: 'React', icon: 'fab fa-react' },
            { name: 'Node.js', icon: 'fab fa-node-js' },
            { name: 'MySQL', icon: 'fas fa-database' },
            { name: 'Google Maps', icon: 'fas fa-map' },
            { name: 'AWS', icon: 'fab fa-aws' }
        ],
        features: [
            {
                icon: 'fas fa-truck',
                title: 'Smart Load Matching',
                description: 'AI-powered algorithm matches loads with available drivers'
            },
            {
                icon: 'fas fa-route',
                title: 'Route Optimization',
                description: 'Optimized routes for fuel efficiency and time savings'
            },
            {
                icon: 'fas fa-satellite-dish',
                title: 'Real-time GPS',
                description: 'Live tracking of shipments and driver location'
            },
            {
                icon: 'fas fa-file-invoice',
                title: 'Digital Documentation',
                description: 'Electronic PODs, invoices, and load documents'
            },
            {
                icon: 'fas fa-money-check',
                title: 'Instant Payments',
                description: 'Fast and secure payment processing for drivers'
            },
            {
                icon: 'fas fa-chart-line',
                title: 'Performance Analytics',
                description: 'Detailed analytics for drivers and fleet managers'
            },
            {
                icon: 'fas fa-comments',
                title: 'In-app Messaging',
                description: 'Direct communication between drivers and shippers'
            },
            {
                icon: 'fas fa-clipboard-check',
                title: 'Compliance Tools',
                description: 'HOS tracking and DOT compliance management'
            }
        ],
        gallery: [
            '../../assets/projects/captain-truck-1.jpg',
            '../../assets/projects/captain-truck-2.jpg',
            '../../assets/projects/captain-truck-3.jpg',
            '../../assets/projects/captain-truck-4.jpg'
        ],
        statistics: [
            { value: '1,000+', label: 'Registered Drivers' },
            { value: '50K+', label: 'Deliveries' },
            { value: '35%', label: 'Empty Miles Reduced' },
            { value: '4.8', label: 'Platform Rating' }
        ],
        testimonial: {
            quote: 'The Captain Truck has revolutionized how we manage our fleet. The platform is intuitive, powerful, and has significantly improved our operational efficiency. DevZeem delivered exceptional quality.',
            name: 'Robert Williams',
            position: 'Operations Manager, Nationwide Logistics'
        }
    }
};

// Get project slug from URL
function getProjectSlug() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('project');
}

// Get platform icon
function getPlatformIcon(platform) {
    const icons = {
        'iOS': 'fab fa-apple',
        'Android': 'fab fa-android',
        'Web': 'fas fa-globe'
    };
    return icons[platform] || 'fas fa-desktop';
}

// Populate page content
function populateProject(projectData) {
    // Update page title
    document.getElementById('page-title').textContent = `${projectData.title} - DevZeem`;
    document.getElementById('breadcrumb-title').textContent = projectData.title;

    // Header section
    document.getElementById('project-category').textContent = projectData.category;
    document.getElementById('project-title').textContent = projectData.title;
    document.getElementById('project-subtitle').textContent = projectData.subtitle;

    // Platform badges
    const platformBadges = document.getElementById('platform-badges');
    platformBadges.innerHTML = projectData.platforms.map(platform => `
        <span class="platform-badge">
            <i class="${getPlatformIcon(platform)}"></i>
            ${platform}
        </span>
    `).join('');

    // Hero image
    document.getElementById('hero-image').src = projectData.heroImage;
    document.getElementById('hero-image').alt = `${projectData.title} Hero Image`;

    // Overview section
    document.getElementById('problem-text').textContent = projectData.problem;
    document.getElementById('solution-text').textContent = projectData.solution;
    document.getElementById('impact-text').textContent = projectData.impact;

    // Tech stack
    const techGrid = document.getElementById('tech-grid');
    techGrid.innerHTML = projectData.techStack.map(tech => `
        <div class="tech-badge">
            <i class="${tech.icon}"></i>
            <span>${tech.name}</span>
        </div>
    `).join('');

    // Features
    const featuresGrid = document.getElementById('features-grid');
    featuresGrid.innerHTML = projectData.features.map(feature => `
        <div class="feature-card">
            <div class="feature-icon">
                <i class="${feature.icon}"></i>
            </div>
            <h3>${feature.title}</h3>
            <p>${feature.description}</p>
        </div>
    `).join('');

    // Gallery
    const galleryGrid = document.getElementById('gallery-grid');
    galleryGrid.innerHTML = projectData.gallery.map((image, index) => `
        <div class="gallery-item">
            <img src="${image}" alt="${projectData.title} Screenshot ${index + 1}">
        </div>
    `).join('');

    // Statistics
    const statsGrid = document.getElementById('stats-grid');
    statsGrid.innerHTML = projectData.statistics.map(stat => `
        <div class="stat-card">
            <div class="stat-value">${stat.value}</div>
            <div class="stat-label">${stat.label}</div>
        </div>
    `).join('');

    // Testimonial (if exists)
    if (projectData.testimonial) {
        const testimonialSection = document.getElementById('testimonial-section');
        testimonialSection.style.display = 'block';
        document.getElementById('testimonial-quote').textContent = projectData.testimonial.quote;
        document.getElementById('testimonial-name').textContent = projectData.testimonial.name;
        document.getElementById('testimonial-position').textContent = projectData.testimonial.position;
    }
}

// Setup project navigation
function setupNavigation(currentSlug) {
    const projectSlugs = Object.keys(projectsData);
    const currentIndex = projectSlugs.indexOf(currentSlug);

    // Previous project
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : projectSlugs.length - 1;
    const prevSlug = projectSlugs[prevIndex];
    const prevProject = projectsData[prevSlug];

    const prevLink = document.getElementById('prev-project');
    prevLink.href = `./project-detail.html?project=${prevSlug}`;
    document.getElementById('prev-project-title').textContent = prevProject.title;

    // Next project
    const nextIndex = currentIndex < projectSlugs.length - 1 ? currentIndex + 1 : 0;
    const nextSlug = projectSlugs[nextIndex];
    const nextProject = projectsData[nextSlug];

    const nextLink = document.getElementById('next-project');
    nextLink.href = `./project-detail.html?project=${nextSlug}`;
    document.getElementById('next-project-title').textContent = nextProject.title;
}

// Show 404 state
function show404() {
    // Hide main content sections
    document.querySelector('.project-header').style.display = 'none';
    document.querySelector('.hero-image').style.display = 'none';
    document.querySelector('.project-overview').style.display = 'none';
    document.querySelector('.tech-stack').style.display = 'none';
    document.querySelector('.key-features').style.display = 'none';
    document.querySelector('.project-gallery').style.display = 'none';
    document.querySelector('.project-statistics').style.display = 'none';
    document.querySelector('.project-navigation').style.display = 'none';
    document.querySelector('.final-cta').style.display = 'none';

    // Show 404 section
    document.getElementById('not-found-section').style.display = 'block';

    // Update page title
    document.getElementById('page-title').textContent = 'Project Not Found - DevZeem';
}

// Initialize page
function init() {
    const projectSlug = getProjectSlug();

    if (!projectSlug || !projectsData[projectSlug]) {
        show404();
        return;
    }

    const projectData = projectsData[projectSlug];
    populateProject(projectData);
    setupNavigation(projectSlug);
}

// Run on page load
document.addEventListener('DOMContentLoaded', init);
