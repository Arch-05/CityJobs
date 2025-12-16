// =====================
// LOCAL STORAGE KEY
// =====================
const STORAGE_KEY = 'localJobsData';

// =====================
// SAMPLE JOBS DATA
// =====================
const sampleJobs = [
    {
        id: 1,
        title: 'Shop Assistant',
        category: 'Shop',
        description: 'Looking for a friendly shop assistant to help customers, manage inventory, and handle billing. No prior experience required, training will be provided.',
        city: 'Mumbai',
        salary: '₹12,000/month',
        contact: '9876543210',
        company: 'Krishna General Store',
        postedDate: '2024-01-15'
    },
    {
        id: 2,
        title: 'Delivery Helper',
        category: 'Delivery',
        description: 'Need a delivery boy with own two-wheeler for local area deliveries. Flexible timings. Petrol allowance provided.',
        city: 'Delhi',
        salary: '₹15,000/month + Incentives',
        contact: '9123456789',
        company: 'Quick Delivery Services',
        postedDate: '2024-01-14'
    },
    {
        id: 3,
        title: 'Salon Helper',
        category: 'Salon',
        description: 'Female candidate required for salon work including shampooing, cleaning, and assisting senior stylists. Great learning opportunity.',
        city: 'Pune',
        salary: '₹10,000/month',
        contact: '9988776655',
        company: 'Glamour Salon',
        postedDate: '2024-01-13'
    },
    {
        id: 4,
        title: 'Office Peon',
        category: 'Office',
        description: 'Required office peon for document handling, tea/coffee service, and general office errands. Fixed working hours 9 AM - 6 PM.',
        city: 'Bangalore',
        salary: '₹11,000/month',
        contact: '9876501234',
        company: 'ABC Enterprises',
        postedDate: '2024-01-12'
    },
    {
        id: 5,
        title: 'Hotel Waiter',
        category: 'Hotel',
        description: 'Looking for energetic waiters for our restaurant. Should have good communication skills. Meals provided during shift.',
        city: 'Mumbai',
        salary: '₹14,000/month + Tips',
        contact: '9012345678',
        company: 'Tasty Treats Restaurant',
        postedDate: '2024-01-11'
    },
    {
        id: 6,
        title: 'Receptionist',
        category: 'Office',
        description: 'Female receptionist required for front desk management. Should know basic computer operations and have pleasant personality.',
        city: 'Chennai',
        salary: '₹13,000/month',
        contact: '9567890123',
        company: 'Sunrise Clinic',
        postedDate: '2024-01-10'
    }
];

// =====================
// UTILITY FUNCTIONS
// =====================

// Initialize localStorage with sample data if empty
function initializeData() {
    const existingData = localStorage.getItem(STORAGE_KEY);
    if (!existingData) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleJobs));
    }
}

// Get all jobs from localStorage
function getAllJobs() {
    initializeData();
    const data = localStorage.getItem(STORAGE_KEY);
    return JSON.parse(data) || [];
}

// Save job to localStorage
function saveJob(job) {
    const jobs = getAllJobs();
    job.id = Date.now();
    job.postedDate = new Date().toISOString().split('T')[0];
    jobs.unshift(job);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
    return job;
}

// Delete job from localStorage
function deleteJob(jobId) {
    const jobs = getAllJobs();
    const filteredJobs = jobs.filter(job => job.id !== jobId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredJobs));
}

// Filter jobs based on search criteria
function filterJobs(jobs, searchText, category, city) {
    return jobs.filter(job => {
        const matchesSearch = !searchText || 
            job.title.toLowerCase().includes(searchText.toLowerCase()) ||
            job.description.toLowerCase().includes(searchText.toLowerCase());
        
        const matchesCategory = !category || job.category === category;
        
        const matchesCity = !city || 
            job.city.toLowerCase().includes(city.toLowerCase());
        
        return matchesSearch && matchesCategory && matchesCity;
    });
}

// Format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-IN', options);
}

// Get category icon
function getCategoryIcon(category) {
    const icons = {
        'Shop': 'store',
        'Salon': 'scissors',
        'Delivery': 'truck',
        'Office': 'laptop',
        'Hotel': 'utensils',
        'Other': 'briefcase'
    };
    return icons[category] || 'briefcase';
}

// =====================
// MOBILE MENU
// =====================
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
}

// Initialize mobile menu on all pages
document.addEventListener('DOMContentLoaded', initMobileMenu);

// =====================
// HOME PAGE
// =====================
function updateJobCount() {
    const totalJobsEl = document.getElementById('totalJobs');
    if (totalJobsEl) {
        const jobs = getAllJobs();
        totalJobsEl.textContent = jobs.length;
    }
}

// =====================
// JOBS PAGE
// =====================
function initJobsPage() {
    const jobsList = document.getElementById('jobsList');
    const noJobs = document.getElementById('noJobs');
    const jobCount = document.getElementById('jobCount');
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const cityFilter = document.getElementById('cityFilter');
    const searchBtn = document.getElementById('searchBtn');
    const clearFilters = document.getElementById('clearFilters');

    // Check for URL parameters (from category links)
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    if (categoryParam && categoryFilter) {
        categoryFilter.value = categoryParam;
    }

    // Render jobs
    function renderJobs() {
        const allJobs = getAllJobs();
        const searchText = searchInput ? searchInput.value : '';
        const category = categoryFilter ? categoryFilter.value : '';
        const city = cityFilter ? cityFilter.value : '';
        
        const filteredJobs = filterJobs(allJobs, searchText, category, city);
        
        if (jobCount) {
            jobCount.textContent = filteredJobs.length;
        }
        
        if (filteredJobs.length === 0) {
            jobsList.style.display = 'none';
            noJobs.style.display = 'block';
        } else {
            jobsList.style.display = 'grid';
            noJobs.style.display = 'none';
            
            jobsList.innerHTML = filteredJobs.map(job => `
                <div class="job-card" data-id="${job.id}">
                    <div class="job-card-header">
                        <h3>${escapeHtml(job.title)}</h3>
                        <span class="job-badge">${escapeHtml(job.category)}</span>
                    </div>
                    <div class="job-card-body">
                        <p>${escapeHtml(job.description)}</p>
                        <div class="job-meta">
                            <div class="job-meta-item">
                                <i data-lucide="map-pin"></i>
                                <span>${escapeHtml(job.city)}</span>
                            </div>
                            <div class="job-meta-item">
                                <i data-lucide="indian-rupee"></i>
                                <span>${escapeHtml(job.salary)}</span>
                            </div>
                            ${job.company ? `
                            <div class="job-meta-item">
                                <i data-lucide="building-2"></i>
                                <span>${escapeHtml(job.company)}</span>
                            </div>
                            ` : ''}
                            <div class="job-meta-item">
                                <i data-lucide="calendar"></i>
                                <span>${formatDate(job.postedDate)}</span>
                            </div>
                        </div>
                    </div>
                    <div class="job-card-footer">
                        <div class="contact-info">
                            <i data-lucide="phone"></i>
                            <a href="tel:${job.contact}">${escapeHtml(job.contact)}</a>
                        </div>
                        <div class="job-actions">
                            <button class="btn btn-danger btn-sm delete-job" data-id="${job.id}">
                                <i data-lucide="trash-2"></i>
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
            
            // Reinitialize Lucide icons
            lucide.createIcons();
            
            // Add delete handlers
            document.querySelectorAll('.delete-job').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const jobId = parseInt(e.currentTarget.dataset.id);
                    if (confirm('Are you sure you want to delete this job?')) {
                        deleteJob(jobId);
                        renderJobs();
                    }
                });
            });
        }
    }

    // Event listeners
    if (searchBtn) {
        searchBtn.addEventListener('click', renderJobs);
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') renderJobs();
        });
    }
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', renderJobs);
    }
    
    if (clearFilters) {
        clearFilters.addEventListener('click', () => {
            if (searchInput) searchInput.value = '';
            if (categoryFilter) categoryFilter.value = '';
            if (cityFilter) cityFilter.value = '';
            renderJobs();
        });
    }

    // Initial render
    renderJobs();
}

// =====================
// POST JOB PAGE
// =====================
function initPostJobPage() {
    const form = document.getElementById('postJobForm');
    const successModal = document.getElementById('successModal');
    const postAnother = document.getElementById('postAnother');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Clear errors
            clearErrors();
            
            // Get form values
            const jobTitle = document.getElementById('jobTitle').value.trim();
            const jobCategory = document.getElementById('jobCategory').value;
            const jobDescription = document.getElementById('jobDescription').value.trim();
            const city = document.getElementById('city').value.trim();
            const salary = document.getElementById('salary').value.trim();
            const contactNumber = document.getElementById('contactNumber').value.trim();
            const companyName = document.getElementById('companyName').value.trim();
            
            // Validation
            let isValid = true;
            
            if (!jobTitle) {
                showError('jobTitleError', 'Job title is required');
                isValid = false;
            }
            
            if (!jobCategory) {
                showError('jobCategoryError', 'Please select a category');
                isValid = false;
            }
            
            if (!jobDescription) {
                showError('jobDescriptionError', 'Job description is required');
                isValid = false;
            } else if (jobDescription.length < 20) {
                showError('jobDescriptionError', 'Description should be at least 20 characters');
                isValid = false;
            }
            
            if (!city) {
                showError('cityError', 'City is required');
                isValid = false;
            }
            
            if (!salary) {
                showError('salaryError', 'Salary is required');
                isValid = false;
            }
            
            if (!contactNumber) {
                showError('contactNumberError', 'Contact number is required');
                isValid = false;
            } else if (!/^[0-9]{10}$/.test(contactNumber)) {
                showError('contactNumberError', 'Please enter a valid 10-digit phone number');
                isValid = false;
            }
            
            if (!isValid) return;
            
            // Save job
            const newJob = {
                title: jobTitle,
                category: jobCategory,
                description: jobDescription,
                city: city,
                salary: salary,
                contact: contactNumber,
                company: companyName
            };
            
            saveJob(newJob);
            
            // Show success modal
            successModal.classList.add('active');
            
            // Reset form
            form.reset();
        });
    }
    
    if (postAnother) {
        postAnother.addEventListener('click', () => {
            successModal.classList.remove('active');
        });
    }
    
    // Close modal when clicking outside
    if (successModal) {
        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                successModal.classList.remove('active');
            }
        });
    }
}

function showError(elementId, message) {
    const errorEl = document.getElementById(elementId);
    if (errorEl) {
        errorEl.textContent = message;
    }
}

function clearErrors() {
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(el => el.textContent = '');
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
