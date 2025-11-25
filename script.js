// DOM Elements
const navLinks = document.querySelector('.nav-links');
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const chatToggleBtn = document.getElementById('chatToggleBtn');
const closeChatBtn = document.getElementById('closeChatBtn');
const chatContainer = document.getElementById('chatContainer');
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const sendMessageBtn = document.getElementById('sendMessageBtn');
const voiceRecordBtn = document.getElementById('voiceRecordBtn');
const recordingIndicator = document.getElementById('recordingIndicator');
const recordedAudio = document.getElementById('recordedAudio');
const settingsBtn = document.getElementById('settingsBtn');
const closeSettingsBtn = document.getElementById('closeSettingsBtn');
const settingsModal = document.getElementById('settingsModal');
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');
const themeOptions = document.querySelectorAll('.theme-option');
const languageSelect = document.getElementById('languageSelect');
const loginSection = document.getElementById('loginSection');
const signupSection = document.getElementById('signupSection');
const userSection = document.getElementById('userSection');
const showSignup = document.getElementById('showSignup');
const showLogin = document.getElementById('showLogin');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const googleLoginBtn = document.getElementById('googleLoginBtn');
const googleSignupBtn = document.getElementById('googleSignupBtn');
const logoutBtn = document.getElementById('logoutBtn');
const themeToggleBtn = document.getElementById('themeToggleBtn');
const themeToggleBtnReport = document.getElementById('themeToggleBtnReport');

// Report page specific elements
const cameraView = document.getElementById('cameraView');
const cameraCanvas = document.getElementById('cameraCanvas');
const cameraPreview = document.getElementById('cameraPreview');
const startCameraBtn = document.getElementById('startCamera');
const captureBtn = document.getElementById('captureBtn');
const retakeBtn = document.getElementById('retakeBtn');
const reportForm = document.getElementById('reportForm');
const locationStatus = document.getElementById('locationStatus');
const latitudeInput = document.getElementById('latitude');
const longitudeInput = document.getElementById('longitude');
const statusMessage = document.getElementById('statusMessage');
const loadingSpinner = document.getElementById('loadingSpinner');
const submitBtn = document.getElementById('submitBtn');

// Variables
let isRecording = false;
let mediaRecorder;
let audioChunks = [];
let currentUser = null;
let stream = null;
let capturedImage = null;

// Initialize the application
function init() {
    // Load saved settings
    loadSettings();
    
    // Check if user is logged in
    checkUserStatus();
    
    // Initialize event listeners
    initEventListeners();
    
    // Initialize smooth scrolling
    initSmoothScrolling();
    
    // Initialize navbar scroll effect
    initNavbarScroll();
    
    // Initialize stats counter if on home page
    if (document.querySelector('.stats')) {
        initStatsCounter();
    }
    
    // Initialize location if on report page
    if (locationStatus) {
        getLocation();
    }
}

// Initialize event listeners
function initEventListeners() {
    // Mobile menu toggle
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    }
    
    // Chat functionality
    if (chatToggleBtn) {
        chatToggleBtn.addEventListener('click', toggleChat);
    }
    if (closeChatBtn) {
        closeChatBtn.addEventListener('click', closeChat);
    }
    if (sendMessageBtn) {
        sendMessageBtn.addEventListener('click', sendMessage);
    }
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });
    }
    
    // Voice recording
    if (voiceRecordBtn) {
        voiceRecordBtn.addEventListener('click', toggleRecording);
    }
    
    // Settings functionality
    if (settingsBtn) {
        settingsBtn.addEventListener('click', openSettings);
    }
    if (closeSettingsBtn) {
        closeSettingsBtn.addEventListener('click', closeSettings);
    }
    
    // Settings tabs
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });
    
    // Theme selection
    themeOptions.forEach(option => {
        option.addEventListener('click', () => selectTheme(option.dataset.theme));
    });
    
    // Language selection
    if (languageSelect) {
        languageSelect.addEventListener('change', changeLanguage);
    }
    
    // Account management
    if (showSignup) showSignup.addEventListener('click', showSignupForm);
    if (showLogin) showLogin.addEventListener('click', showLoginForm);
    if (loginForm) loginForm.addEventListener('submit', handleLogin);
    if (signupForm) signupForm.addEventListener('submit', handleSignup);
    if (googleLoginBtn) googleLoginBtn.addEventListener('click', handleGoogleLogin);
    if (googleSignupBtn) googleSignupBtn.addEventListener('click', handleGoogleSignup);
    if (logoutBtn) logoutBtn.addEventListener('click', handleLogout);
    
    // Theme toggle buttons
    if (themeToggleBtn) themeToggleBtn.addEventListener('click', toggleThemeModal);
    if (themeToggleBtnReport) themeToggleBtnReport.addEventListener('click', toggleThemeModal);
    
    // Close settings when clicking outside
    if (settingsModal) {
        settingsModal.addEventListener('click', (e) => {
            if (e.target === settingsModal) closeSettings();
        });
    }
    
    // Report page specific event listeners
    if (startCameraBtn) {
        startCameraBtn.addEventListener('click', startCamera);
        captureBtn.addEventListener('click', capturePhoto);
        retakeBtn.addEventListener('click', retakePhoto);
        reportForm.addEventListener('submit', submitReport);
    }
}

// Mobile menu toggle
function toggleMobileMenu() {
    if (navLinks) navLinks.classList.toggle('active');
    if (mobileMenuToggle) mobileMenuToggle.classList.toggle('active');
}

// Chat functionality
function toggleChat() {
    if (chatContainer) chatContainer.classList.toggle('active');
}

function closeChat() {
    if (chatContainer) chatContainer.classList.remove('active');
}

function sendMessage() {
    const message = chatInput.value.trim();
    if (!message) return;
    
    // Add user message to chat
    addMessage(message, 'user');
    
    // Clear input
    chatInput.value = '';
    
    // Simulate AI response
    setTimeout(() => {
        const response = generateAIResponse(message);
        addMessage(response, 'bot');
    }, 1000);
}

function addMessage(text, sender) {
    if (!chatMessages) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    const messageP = document.createElement('p');
    messageP.textContent = text;
    
    contentDiv.appendChild(messageP);
    messageDiv.appendChild(contentDiv);
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function generateAIResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
        return "Hello! I'm your Clean City assistant. How can I help you today?";
    } else if (lowerMessage.includes('report') || lowerMessage.includes('pothole')) {
        return "To report a pothole, click on 'Report Issue' in the navigation menu. You'll need to take a photo and provide location details.";
    } else if (lowerMessage.includes('time') || lowerMessage.includes('long')) {
        return "Our cleanup crews typically respond within 2-3 hours after report verification.";
    } else if (lowerMessage.includes('cost') || lowerMessage.includes('price')) {
        return "Reporting potholes through Clean City is completely free for citizens!";
    } else if (lowerMessage.includes('thank')) {
        return "You're welcome! Is there anything else I can help you with?";
    } else {
        return "I'm here to help with pothole reporting and Clean City services. You can ask me about how to report issues, response times, or general information about our service.";
    }
}

// Voice recording functionality
async function toggleRecording() {
    if (!isRecording) {
        // Start recording
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaRecorder = new MediaRecorder(stream);
            audioChunks = [];
            
            mediaRecorder.ondataavailable = (event) => {
                audioChunks.push(event.data);
            };
            
            mediaRecorder.onstop = () => {
                const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
                const audioUrl = URL.createObjectURL(audioBlob);
                recordedAudio.src = audioUrl;
                
                // Show the audio player
                recordedAudio.style.display = 'block';
                
                // Add a message about the recording
                addMessage("I've recorded your voice message. You can play it back using the audio player below.", 'bot');
            };
            
            mediaRecorder.start();
            isRecording = true;
            voiceRecordBtn.classList.add('recording');
            recordingIndicator.classList.add('active');
        } catch (error) {
            console.error('Error accessing microphone:', error);
            addMessage("I'm unable to access your microphone. Please check your browser permissions.", 'bot');
        }
    } else {
        // Stop recording
        mediaRecorder.stop();
        isRecording = false;
        voiceRecordBtn.classList.remove('recording');
        recordingIndicator.classList.remove('active');
        
        // Stop all tracks
        mediaRecorder.stream.getTracks().forEach(track => track.stop());
    }
}

// Settings functionality
function openSettings() {
    if (settingsModal) settingsModal.classList.add('active');
}

function closeSettings() {
    if (settingsModal) settingsModal.classList.remove('active');
}

function switchTab(tabName) {
    // Update active tab button
    tabBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    
    // Show active tab content
    tabContents.forEach(content => {
        content.classList.toggle('active', content.id === `${tabName}Tab`);
    });
}

function toggleThemeModal() {
    switchTab('theme');
    openSettings();
}

function selectTheme(theme) {
    // Update active theme option
    themeOptions.forEach(option => {
        option.classList.toggle('active', option.dataset.theme === theme);
    });
    
    // Apply theme
    document.body.className = '';
    document.body.classList.add(`${theme}-theme`);
    
    // Save theme preference
    localStorage.setItem('cleanCityTheme', theme);
    
    // Close settings if open
    closeSettings();
}

function changeLanguage() {
    const language = languageSelect.value;
    
    // In a real app, you would update all text content based on the selected language
    console.log(`Language changed to: ${language}`);
    
    // Save language preference
    localStorage.setItem('cleanCityLanguage', language);
}

// Account management
function showSignupForm(e) {
    e.preventDefault();
    if (loginSection) loginSection.style.display = 'none';
    if (signupSection) signupSection.style.display = 'block';
}

function showLoginForm(e) {
    e.preventDefault();
    if (signupSection) signupSection.style.display = 'none';
    if (loginSection) loginSection.style.display = 'block';
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // In a real app, you would send this to your backend
    console.log('Login attempt:', { email, password });
    
    // Simulate successful login
    currentUser = {
        name: 'John Doe',
        email: email
    };
    
    // Update UI
    updateUserUI();
    closeSettings();
    
    // Show success message
    if (chatMessages) {
        addMessage(`Welcome back to Clean City, ${currentUser.name}! How can I help you today?`, 'bot');
    }
}

function handleSignup(e) {
    e.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;
    
    // Validate passwords match
    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }
    
    // In a real app, you would send this to your backend
    console.log('Signup attempt:', { name, email, password });
    
    // Simulate successful signup
    currentUser = {
        name: name,
        email: email
    };
    
    // Update UI
    updateUserUI();
    closeSettings();
    
    // Show welcome message
    if (chatMessages) {
        addMessage(`Welcome to Clean City, ${currentUser.name}! I'm your AI assistant. How can I help you today?`, 'bot');
    }
}

function handleGoogleLogin() {
    // In a real app, you would implement Google OAuth
    console.log('Google login clicked');
    
    // Simulate successful login
    currentUser = {
        name: 'Google User',
        email: 'user@gmail.com'
    };
    
    // Update UI
    updateUserUI();
    closeSettings();
    
    // Show success message
    if (chatMessages) {
        addMessage(`Welcome to Clean City, ${currentUser.name}! How can I help you today?`, 'bot');
    }
}

function handleGoogleSignup() {
    // In a real app, you would implement Google OAuth
    console.log('Google signup clicked');
    
    // Simulate successful signup
    currentUser = {
        name: 'Google User',
        email: 'user@gmail.com'
    };
    
    // Update UI
    updateUserUI();
    closeSettings();
    
    // Show welcome message
    if (chatMessages) {
        addMessage(`Welcome to Clean City, ${currentUser.name}! I'm your AI assistant. How can I help you today?`, 'bot');
    }
}

function handleLogout() {
    currentUser = null;
    
    // Update UI
    updateUserUI();
    
    // Show login form
    showLoginForm({ preventDefault: () => {} });
    
    // Show goodbye message
    if (chatMessages) {
        addMessage("You've been logged out. Let me know if you need any help!", 'bot');
    }
}

function updateUserUI() {
    if (currentUser) {
        // User is logged in
        if (loginSection) loginSection.style.display = 'none';
        if (signupSection) signupSection.style.display = 'none';
        if (userSection) userSection.style.display = 'block';
        
        // Update user info
        if (document.getElementById('userName')) {
            document.getElementById('userName').textContent = currentUser.name;
        }
        if (document.getElementById('userEmail')) {
            document.getElementById('userEmail').textContent = currentUser.email;
        }
    } else {
        // User is not logged in
        if (userSection) userSection.style.display = 'none';
        if (loginSection) loginSection.style.display = 'block';
    }
}

function checkUserStatus() {
    // In a real app, you would check if the user is logged in
    // For now, we'll simulate no user by default
    currentUser = null;
    updateUserUI();
}

// Load saved settings
function loadSettings() {
    // Load theme
    const savedTheme = localStorage.getItem('cleanCityTheme') || 'light';
    selectTheme(savedTheme);
    
    // Load language
    const savedLanguage = localStorage.getItem('cleanCityLanguage') || 'en';
    if (languageSelect) {
        languageSelect.value = savedLanguage;
    }
}

// Smooth scrolling for navigation links - FIXED VERSION
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            
            // Check if href is valid and not just "#"
            if (href && href !== '#') {
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    // Close mobile menu if open
                    if (navLinks) {
                        navLinks.classList.remove('active');
                    }
                    if (mobileMenuToggle) {
                        mobileMenuToggle.classList.remove('active');
                    }
                }
            }
        });
    });
}

// Navbar scroll effect
function initNavbarScroll() {
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (window.scrollY > 100) {
                navbar.style.background = 'rgba(26, 26, 46, 0.95)';
            } else {
                navbar.style.background = 'rgba(26, 26, 46, 0.9)';
            }
        }
    });
}

// Stats counter animation
function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumber = entry.target;
                const target = parseInt(statNumber.getAttribute('data-count'));
                const suffix = statNumber.textContent.includes('%') ? '%' : '';
                animateValue(statNumber, 0, target, 2000, suffix);
                observer.unobserve(statNumber);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => observer.observe(stat));
}

function animateValue(element, start, end, duration, suffix = '') {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value + suffix;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Report Page Functions
function getLocation() {
    if (navigator.geolocation) {
        locationStatus.innerHTML = '<i class="fas fa-sync fa-spin"></i> Getting your location...';
        
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                latitudeInput.value = lat;
                longitudeInput.value = lng;
                
                locationStatus.innerHTML = 
                    `<i class="fas fa-check-circle" style="color: var(--success);"></i> 
                     Location captured: ${lat.toFixed(6)}, ${lng.toFixed(6)}`;
                
                getAddressFromCoordinates(lat, lng);
            },
            (error) => {
                console.error('Error getting location:', error);
                locationStatus.innerHTML = 
                    `<i class="fas fa-exclamation-triangle" style="color: var(--danger);"></i> 
                     Unable to get location. Please enter address manually.`;
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 60000
            }
        );
    } else {
        locationStatus.innerHTML = 
            `<i class="fas fa-exclamation-triangle" style="color: var(--danger);"></i> 
             Geolocation is not supported by this browser.`;
    }
}

function getAddressFromCoordinates(lat, lng) {
    const addressInput = document.getElementById('address');
    if (addressInput && !addressInput.value) {
        addressInput.value = `Near coordinates: ${lat.toFixed(4)}, ${lng.toFixed(4)}`;
    }
}

async function startCamera() {
    try {
        stream = await navigator.mediaDevices.getUserMedia({ 
            video: { 
                facingMode: 'environment',
                width: { ideal: 1280 },
                height: { ideal: 720 }
            } 
        });
        
        cameraView.srcObject = stream;
        cameraView.style.display = 'block';
        startCameraBtn.style.display = 'none';
        captureBtn.style.display = 'inline-block';
        cameraPreview.style.display = 'none';
        retakeBtn.style.display = 'none';
        
        showMessage('Camera started successfully! Point at the pit hole and capture a clear photo.', 'success');
    } catch (err) {
        console.error('Error accessing camera:', err);
        showMessage('Error accessing camera. Please ensure you have granted camera permissions.', 'error');
    }
}

function capturePhoto() {
    try {
        const videoWidth = cameraView.videoWidth;
        const videoHeight = cameraView.videoHeight;
        
        cameraCanvas.width = videoWidth;
        cameraCanvas.height = videoHeight;
        
        const context = cameraCanvas.getContext('2d');
        context.drawImage(cameraView, 0, 0, videoWidth, videoHeight);
        
        capturedImage = cameraCanvas.toDataURL('image/jpeg', 0.8);
        
        cameraPreview.src = capturedImage;
        cameraPreview.style.display = 'block';
        cameraPreview.classList.add('camera-flash');
        cameraView.style.display = 'none';
        captureBtn.style.display = 'none';
        retakeBtn.style.display = 'inline-block';
        
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            stream = null;
        }
        
        setTimeout(() => {
            cameraPreview.classList.remove('camera-flash');
        }, 500);
        
        showMessage('Photo captured successfully! You can retake if needed.', 'success');
    } catch (err) {
        console.error('Error capturing photo:', err);
        showMessage('Error capturing photo. Please try again.', 'error');
    }
}

function retakePhoto() {
    cameraPreview.style.display = 'none';
    retakeBtn.style.display = 'none';
    startCameraBtn.style.display = 'inline-block';
    capturedImage = null;
    
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
        stream = null;
    }
}

async function submitReport(e) {
    e.preventDefault();
    
    const address = document.getElementById('address').value.trim();
    if (!address) {
        showMessage('Please enter the pit hole location address.', 'error');
        return;
    }
    
    if (!capturedImage) {
        showMessage('Please capture a photo of the pit hole before submitting.', 'error');
        return;
    }

    if (!latitudeInput.value || !longitudeInput.value) {
        showMessage('Please wait for location detection or enter coordinates manually.', 'error');
        return;
    }

    // Show loading state
    loadingSpinner.style.display = 'block';
    submitBtn.disabled = true;

    try {
        // Prepare form data
        const formData = new FormData();
        formData.append('address', address);
        formData.append('landmark', document.getElementById('landmark').value);
        formData.append('description', document.getElementById('description').value);
        formData.append('severity', document.getElementById('severity').value);
        formData.append('latitude', latitudeInput.value);
        formData.append('longitude', longitudeInput.value);
        formData.append('timestamp', new Date().toISOString());
        
        // Convert base64 image to blob
        const blob = dataURLtoBlob(capturedImage);
        formData.append('image', blob, 'pit-hole.jpg');

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        showMessage('✅ Report submitted successfully to Clean City! Our team will verify and dispatch cleanup crew within 2-3 hours.', 'success');
        resetForm();
        
    } catch (error) {
        console.error('Error submitting report:', error);
        showMessage('❌ Error submitting report to Clean City. Please try again.', 'error');
    } finally {
        loadingSpinner.style.display = 'none';
        submitBtn.disabled = false;
    }
}

function resetForm() {
    reportForm.reset();
    cameraPreview.style.display = 'none';
    retakeBtn.style.display = 'none';
    startCameraBtn.style.display = 'inline-block';
    capturedImage = null;
    
    // Re-get location
    getLocation();
}

function dataURLtoBlob(dataURL) {
    try {
        const byteString = atob(dataURL.split(',')[1]);
        const mimeString = dataURL.split(',')[0].split(':')[1].split(';')[0];
        const ab = new ArrayBuffer(byteString.length);
        const ia = new Uint8Array(ab);
        for (let i = 0; i < byteString.length; i++) {
            ia[i] = byteString.charCodeAt(i);
        }
        return new Blob([ab], { type: mimeString });
    } catch (err) {
        console.error('Error converting image to blob:', err);
        return null;
    }
}

function showMessage(message, type) {
    statusMessage.textContent = message;
    statusMessage.className = `status-message ${type}`;
    statusMessage.style.display = 'block';
    
    if (type === 'success') {
        setTimeout(() => {
            statusMessage.style.display = 'none';
        }, 5000);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', init);