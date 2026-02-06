// ===================================
// Project Data
// ===================================
const projectData = {
    doclogbook: {
        title: 'DocLogBook',
        tagline: 'Professional Record Management App',
        description: 'A comprehensive medical record management application designed for healthcare professionals to manage patient records efficiently. Built entirely as a freelance project from design to deployment.',
        platform: 'Android & iOS',
        tech: ['Flutter', 'Dart', 'Firebase', 'Cloud Firestore', 'Push Notifications', 'Secure Storage'],
        features: [
            'Single-tap record management for professionals',
            'Secure patient data storage with encryption',
            'Cloud synchronization across devices',
            'Offline mode for uninterrupted access',
            'Professional dashboard with analytics',
            'Push notifications for important updates',
            'Multi-user support with role-based access'
        ],
        stats: {
            downloads: '2K+ Downloads',
            timeline: 'Within 2 months',
            role: 'Solo Developer'
        },
        website: 'https://www.doclogbook.com/',
        badge: 'Freelance Project'
    },
    dealalead: {
        title: 'DealaLead',
        tagline: 'Real Estate Platform',
        description: 'A complete real estate web and mobile platform connecting buyers, sellers, and agents. Built using Flutter for both web and mobile with advanced state management using Riverpod and secure JWT-based authentication.',
        platform: 'Web & Mobile (Flutter)',
        tech: ['Flutter', 'Riverpod', 'JWT Authentication', 'REST APIs', 'Django Backend', 'PostgreSQL'],
        features: [
            'Property listing and search functionality',
            'Advanced filtering and sorting options',
            'User authentication with JWT tokens',
            'Real-time chat between buyers and agents',
            'Property comparison tools',
            'Saved searches and favorites',
            'Admin dashboard for property management',
            'Responsive design for all devices'
        ],
        stats: {
            platform: 'Web & Mobile',
            role: 'Solo Developer',
            stack: 'Flutter + Riverpod'
        },
        website: 'https://dealalead.com/',
        badge: 'Freelance Project'
    },
    mobizone: {
        title: 'Mobizone',
        tagline: 'Enterprise Asset Management',
        description: 'An enterprise-level application for Sysnet Global Technology Pvt. Ltd. that manages company assets and internal operations. Successfully migrated the entire system from Java to Flutter, bringing modern UI/UX and improved performance.',
        platform: 'Android & iOS',
        tech: ['Flutter', 'Dart', 'REST APIs', 'SQLite', 'Background Services', 'QR Code Scanning'],
        features: [
            'Company asset tracking and management',
            'Employee asset assignment system',
            'QR code scanning for quick asset identification',
            'Asset maintenance scheduling',
            'Detailed reporting and analytics',
            'Internal operations workflow management',
            'Role-based access control',
            'Offline data synchronization'
        ],
        stats: {
            migration: 'Java → Flutter',
            company: 'Sysnet Global Technology',
            type: 'Enterprise Solution'
        },
        badge: 'Company Project'
    },
    vimukti: {
        title: 'Vimukti Sanstha',
        tagline: 'Teacher Management System',
        description: 'A comprehensive teacher attendance and leave management application for educational institutions. Streamlines administrative tasks with features for attendance tracking, leave applications, and internal communication.',
        platform: 'Android & iOS',
        tech: ['Flutter', 'Dart', 'Firebase', 'Cloud Functions', 'FCM', 'Real-time Database'],
        features: [
            'Digital attendance marking system',
            'Leave application and approval workflow',
            'Push notifications for important updates',
            'Internal chat system for teachers',
            'Calendar view for schedules and events',
            'Monthly attendance reports',
            'Admin panel for management',
            'Profile management for teachers'
        ],
        stats: {
            company: 'Sysnet Global Technology',
            type: 'Enterprise Solution',
            users: 'Educational Institution'
        },
        badge: 'Company Project'
    },
    mobibot: {
        title: 'MobiBot',
        tagline: 'AI Assistant (Gemini API)',
        description: 'An intelligent AI-powered assistant built for internal company use to boost productivity. Leverages Google\'s Gemini API to provide smart responses and automate routine tasks for team members.',
        platform: 'Android & iOS',
        tech: ['Flutter', 'Dart', 'Gemini API', 'Natural Language Processing', 'Cloud Storage', 'Firebase'],
        features: [
            'AI-powered conversational interface',
            'Context-aware responses using Gemini API',
            'Task automation and reminders',
            'Quick access to company information',
            'Smart suggestions based on user queries',
            'Conversation history storage',
            'Multi-user support',
            'Customizable AI behavior for company needs'
        ],
        stats: {
            company: 'Sysnet Global Technology',
            tech: 'Gemini API',
            purpose: 'Internal Productivity'
        },
        badge: 'Company Project'
    },
    biztura: {
        title: 'Biztura',
        tagline: 'Multi-studio Yoga & Wellness Platform',
        description: 'A comprehensive platform for managing multiple yoga and wellness studios. Handles everything from class scheduling to payments, attendance tracking, and finance management. Built as a freelancer with complete ownership from design to deployment.',
        platform: 'Android & iOS',
        tech: ['Flutter', 'Dart', 'Payment Integration', 'Firebase', 'Cloud Functions', 'Analytics'],
        features: [
            'Multi-studio management system',
            'Class scheduling and booking',
            'Integrated payment processing',
            'Attendance tracking for students',
            'Trainer profile management',
            'Finance and revenue tracking',
            'Student progress monitoring',
            'Push notifications for class reminders',
            'Admin dashboard with analytics'
        ],
        stats: {
            role: 'Solo Developer',
            features: 'Classes, Payments, Finance',
            type: 'Multi-studio Platform'
        },
        badge: 'Freelance Project'
    }
};

// ===================================
// Smooth Scroll & Navigation
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollAnimations();
    initSkillBars();
    initTypedText();
    initProjectModals();
    initContactForm();
});

// Navigation functionality
function initNavigation() {
    const header = document.getElementById('header');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky header on scroll
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Smooth scroll and active state
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);

                if (targetSection) {
                    const headerHeight = header.offsetHeight;
                    const targetPosition = targetSection.offsetTop - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });

                    // Close mobile menu
                    navMenu.classList.remove('active');

                    // Update active state
                    updateActiveNav(link);
                }
            }
        });
    });

    // Update active nav on scroll
    window.addEventListener('scroll', debounce(() => {
        let current = '';
        const sections = document.querySelectorAll('.section');

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (pageYOffset >= (sectionTop - header.offsetHeight - 100)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }, 100));
}

function updateActiveNav(activeLink) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    activeLink.classList.add('active');
}

// ===================================
// Scroll Animations
// ===================================
function initScrollAnimations() {
    const revealElements = document.querySelectorAll('.skill-card, .project-card, .about-card, .blog-card, .education-item, .timeline-item');

    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal', 'active');
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });
}

// ===================================
// Skill Bar Animations
// ===================================
function initSkillBars() {
    const skillCards = document.querySelectorAll('.skill-card');

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target.querySelector('.progress-bar');
                const percentage = progressBar.getAttribute('data-progress');

                entry.target.classList.add('visible');
                progressBar.style.setProperty('--progress-width', `${percentage}%`);
                progressBar.style.width = `${percentage}%`;

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    skillCards.forEach(card => {
        observer.observe(card);
    });
}

// ===================================
// Typed Text Effect
// ===================================
function initTypedText() {
    const texts = [
        'Flutter Developer',
        'Solo Developer',
        'Freelancer',
        'Mobile App Engineer'
    ];

    const typedTextElement = document.querySelector('.typed-text');

    if (!typedTextElement) return;

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentText = texts[textIndex];

        if (isDeleting) {
            typedTextElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typedTextElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentText.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typingSpeed = 500; // Pause before starting new word
        }

        setTimeout(type, typingSpeed);
    }

    // Start typing effect
    setTimeout(type, 1000);
}

// ===================================
// Project Modals
// ===================================
function initProjectModals() {
    const projectCards = document.querySelectorAll('.project-card');
    const modal = document.getElementById('projectModal');
    const modalClose = document.getElementById('modalClose');
    const modalBody = document.getElementById('modalBody');

    projectCards.forEach(card => {
        const projectBtn = card.querySelector('.project-btn');
        projectBtn.addEventListener('click', () => {
            const projectKey = card.getAttribute('data-project');
            openProjectModal(projectKey);
        });
    });

    // Close modal
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    // Close on outside click
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // Close on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    function openProjectModal(projectKey) {
        const project = projectData[projectKey];

        if (!project) return;

        const modalContent = `
            <div class="modal-header">
                <h2>${project.title}</h2>
                <p>${project.tagline}</p>
                <span class="project-badge ${project.badge.toLowerCase().includes('freelance') ? 'freelance' : 'company'}">${project.badge}</span>
            </div>
            
            <div class="modal-section">
                <h3>Overview</h3>
                <p>${project.description}</p>
            </div>
            
            <div class="modal-section">
                <h3>Platform</h3>
                <p>${project.platform}</p>
            </div>
            
            <div class="modal-section">
                <h3>Technology Stack</h3>
                <ul>
                    ${project.tech.map(tech => `<li>${tech}</li>`).join('')}
                </ul>
            </div>
            
            <div class="modal-section">
                <h3>Key Features</h3>
                <ul>
                    ${project.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
            </div>
            
            <div class="modal-section">
                <h3>Project Stats</h3>
                <ul>
                    ${Object.entries(project.stats).map(([key, value]) => `<li><strong>${key.charAt(0).toUpperCase() + key.slice(1)}:</strong> ${value}</li>`).join('')}
                </ul>
            </div>
            
            ${project.website ? `
                <div class="modal-section">
                    <a href="${project.website}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                        <i class="fas fa-external-link-alt"></i> Visit Website
                    </a>
                </div>
            ` : ''}
        `;

        modalBody.innerHTML = modalContent;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ===================================
// Contact Form
// ===================================
function initContactForm() {
    const form = document.getElementById('contactForm');

    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const message = document.getElementById('contactMessage').value.trim();

        // Clear previous errors
        clearFormErrors();

        // Validate
        let hasError = false;

        if (name.length < 2) {
            showFormError('nameError', 'Please enter your full name');
            hasError = true;
        }

        if (!isValidEmail(email)) {
            showFormError('emailError', 'Please enter a valid email address');
            hasError = true;
        }

        if (message.length < 10) {
            showFormError('messageError', 'Message should be at least 10 characters');
            hasError = true;
        }

        if (hasError) return;

        // Show loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;

        // Open email client with pre-filled data
        try {
            await simulateFormSubmission({ name, email, message });

            showFormMessage('success', 'Opening your email client... Please send the email to complete your message!');
            form.reset();
        } catch (error) {
            showFormMessage('error', 'Oops! Something went wrong. Please contact me directly at vikassinghkandari1@gmail.com');
        } finally {
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
        }
    });
}

function clearFormErrors() {
    document.querySelectorAll('.form-error').forEach(error => {
        error.textContent = '';
    });
    hideFormMessage();
}

function showFormError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
    }
}

function showFormMessage(type, message) {
    const messageElement = document.getElementById('formMessage');
    if (messageElement) {
        messageElement.textContent = message;
        messageElement.className = `form-message ${type}`;
    }
}

function hideFormMessage() {
    const messageElement = document.getElementById('formMessage');
    if (messageElement) {
        messageElement.className = 'form-message';
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

async function simulateFormSubmission(data) {
    // Create mailto link with pre-filled data
    const subject = `Portfolio Contact from ${data.name}`;
    const body = `Name: ${data.name}%0D%0AEmail: ${data.email}%0D%0A%0D%0AMessage:%0D%0A${data.message}`;

    const mailtoLink = `mailto:vikassinghkandari1@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;

    // Open email client
    window.location.href = mailtoLink;

    return new Promise((resolve) => {
        setTimeout(() => {
            resolve();
        }, 500);
    });
}

// ===================================
// Utility Functions
// ===================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===================================
// Performance Optimization
// ===================================
// Lazy load images when implemented
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src');
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading if needed
if (document.readyState === 'complete') {
    lazyLoadImages();
} else {
    window.addEventListener('load', lazyLoadImages);
}
