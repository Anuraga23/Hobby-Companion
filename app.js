// Main application logic

// Global state
const appState = {
    selectedMood: null,
    selectedTime: null,
    selectedEnergy: 2,
    selectedPreference: 'indoor',
    currentRecommendation: null
};

// Store user preferences globally for chatbot context
window.currentUserPreferences = {};

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    loadFavorites();
});

function initializeApp() {
    setupMoodSelection();
    setupTimeSelection();
    setupEnergySlider();
    setupPreferenceToggle();
    setupFindHobbyButton();
    setupResultActions();
    setupNavigation();
}

// Mood Selection
function setupMoodSelection() {
    const moodCards = document.querySelectorAll('.mood-card');
    moodCards.forEach(card => {
        card.addEventListener('click', () => {
            // Remove previous selection
            moodCards.forEach(c => c.classList.remove('selected'));
            // Add selection to clicked card
            card.classList.add('selected');
            appState.selectedMood = card.dataset.mood;
            updateFindButtonState();
        });
    });
}

// Time Selection
function setupTimeSelection() {
    const timeButtons = document.querySelectorAll('.time-btn');
    timeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove previous selection
            timeButtons.forEach(b => b.classList.remove('selected'));
            // Add selection to clicked button
            btn.classList.add('selected');
            appState.selectedTime = parseInt(btn.dataset.time);
            updateFindButtonState();
        });
    });
}

// Energy Slider
function setupEnergySlider() {
    const slider = document.getElementById('energy-slider');
    slider.addEventListener('input', (e) => {
        appState.selectedEnergy = parseInt(e.target.value);
    });
}

// Preference Toggle
function setupPreferenceToggle() {
    const preferenceButtons = document.querySelectorAll('.preference-btn');
    preferenceButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove previous selection
            preferenceButtons.forEach(b => b.classList.remove('active'));
            // Add selection to clicked button
            btn.classList.add('active');
            appState.selectedPreference = btn.dataset.preference;
        });
    });
}

// Find Hobby Button
function setupFindHobbyButton() {
    const findBtn = document.getElementById('find-hobby-btn');
    findBtn.addEventListener('click', () => {
        if (appState.selectedMood && appState.selectedTime) {
            findHobby();
        }
    });
}

function updateFindButtonState() {
    const findBtn = document.getElementById('find-hobby-btn');
    if (appState.selectedMood && appState.selectedTime) {
        findBtn.disabled = false;
    } else {
        findBtn.disabled = true;
    }
}

function findHobby() {
    // Show loading state
    const findBtn = document.getElementById('find-hobby-btn');
    const originalText = findBtn.innerHTML;
    findBtn.disabled = true;
    findBtn.innerHTML = '<span>Finding...</span>';
    
    // Update global preferences for chatbot
    window.currentUserPreferences = {
        mood: appState.selectedMood,
        time: appState.selectedTime,
        energy: appState.selectedEnergy,
        preference: appState.selectedPreference
    };
    
    // Get recommendation
    setTimeout(() => {
        const recommendation = getHobbyRecommendation(
            appState.selectedMood,
            appState.selectedTime,
            appState.selectedEnergy,
            appState.selectedPreference
        );
        
        appState.currentRecommendation = recommendation;
        displayRecommendation(recommendation);
        
        // Reset button
        findBtn.disabled = false;
        findBtn.innerHTML = originalText;
        
        // Scroll to results
        document.getElementById('results-section').scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }, 500);
}

function displayRecommendation(hobby) {
    const resultsSection = document.getElementById('results-section');
    const resultTitle = document.getElementById('result-title');
    const difficultyBadge = document.getElementById('difficulty-badge');
    const materialsList = document.getElementById('materials-list');
    const instructionsList = document.getElementById('instructions-list');
    
    // Set title
    resultTitle.textContent = hobby.name;
    
    // Set difficulty badge
    difficultyBadge.textContent = `Difficulty: ${hobby.difficulty.charAt(0).toUpperCase() + hobby.difficulty.slice(1)}`;
    difficultyBadge.className = `difficulty-badge ${hobby.difficulty}`;
    
    // Clear and populate materials
    materialsList.innerHTML = '';
    hobby.materials.forEach(material => {
        const li = document.createElement('li');
        li.textContent = material;
        materialsList.appendChild(li);
    });
    
    // Clear and populate instructions
    instructionsList.innerHTML = '';
    hobby.instructions.forEach(instruction => {
        const li = document.createElement('li');
        li.textContent = instruction;
        instructionsList.appendChild(li);
    });
    
    // Show results section
    resultsSection.style.display = 'block';
    
    // Hide favorites section if visible
    document.getElementById('favorites-section').style.display = 'none';
    
    // Update save button state
    updateSaveButtonState();
}

// Result Actions
function setupResultActions() {
    // Save button
    const saveBtn = document.getElementById('save-btn');
    saveBtn.addEventListener('click', () => {
        if (appState.currentRecommendation) {
            saveToFavorites(appState.currentRecommendation);
        }
    });
    
    // Share button
    const shareBtn = document.getElementById('share-btn');
    shareBtn.addEventListener('click', () => {
        if (appState.currentRecommendation) {
            shareHobby(appState.currentRecommendation);
        }
    });
    
    // Print button
    const printBtn = document.getElementById('print-btn');
    printBtn.addEventListener('click', () => {
        window.print();
    });
    
    // Another suggestion button
    const anotherBtn = document.getElementById('another-suggestion-btn');
    anotherBtn.addEventListener('click', () => {
        findHobby();
    });
}

function updateSaveButtonState() {
    const saveBtn = document.getElementById('save-btn');
    if (!appState.currentRecommendation) return;
    
    const favorites = getFavorites();
    const isSaved = favorites.some(fav => 
        fav.name === appState.currentRecommendation.name &&
        fav.mood === appState.selectedMood
    );
    
    if (isSaved) {
        saveBtn.style.opacity = '0.6';
        saveBtn.title = 'Already saved';
    } else {
        saveBtn.style.opacity = '1';
        saveBtn.title = 'Save to Favorites';
    }
}

function saveToFavorites(hobby) {
    const favorites = getFavorites();
    
    // Check if already saved
    const isDuplicate = favorites.some(fav => 
        fav.name === hobby.name &&
        fav.mood === appState.selectedMood
    );
    
    if (isDuplicate) {
        showNotification('This hobby is already in your favorites!', 'info');
        return;
    }
    
    // Add to favorites
    const favorite = {
        ...hobby,
        mood: appState.selectedMood,
        time: appState.selectedTime,
        savedAt: new Date().toISOString()
    };
    
    favorites.push(favorite);
    localStorage.setItem('hobbyFavorites', JSON.stringify(favorites));
    
    showNotification('Hobby saved to favorites!', 'success');
    updateSaveButtonState();
    loadFavorites();
}

function getFavorites() {
    const stored = localStorage.getItem('hobbyFavorites');
    return stored ? JSON.parse(stored) : [];
}

function loadFavorites() {
    const favorites = getFavorites();
    const favoritesGrid = document.getElementById('favorites-grid');
    
    if (favorites.length === 0) {
        favoritesGrid.innerHTML = '<p class="empty-state">No favorites yet. Start exploring hobbies to save your favorites!</p>';
        return;
    }
    
    favoritesGrid.innerHTML = '';
    favorites.forEach(favorite => {
        const card = createFavoriteCard(favorite);
        favoritesGrid.appendChild(card);
    });
}

function createFavoriteCard(favorite) {
    const card = document.createElement('div');
    card.className = 'favorite-card';
    
    card.innerHTML = `
        <h3 style="color: var(--primary); margin-bottom: 0.5rem;">${favorite.name}</h3>
        <p style="color: var(--secondary); font-size: 0.875rem; margin-bottom: 0.5rem;">
            Mood: ${favorite.mood} | Time: ${favorite.time} mins
        </p>
        <p style="color: var(--text); font-size: 0.9rem; margin-bottom: 1rem;">
            ${favorite.instructions[0]}
        </p>
        <div style="display: flex; gap: 0.5rem;">
            <button class="secondary-button" style="flex: 1; font-size: 0.875rem;" onclick="viewFavorite('${favorite.name}', '${favorite.mood}')">
                View Details
            </button>
            <button class="secondary-button" style="flex: 1; font-size: 0.875rem; background: #FFEBEE; color: #F44336; border-color: #F44336;" onclick="removeFavorite('${favorite.name}', '${favorite.mood}')">
                Remove
            </button>
        </div>
    `;
    
    return card;
}

// Make functions available globally for onclick handlers
window.viewFavorite = function(name, mood) {
    const favorites = getFavorites();
    const favorite = favorites.find(fav => fav.name === name && fav.mood === mood);
    
    if (favorite) {
        appState.currentRecommendation = favorite;
        displayRecommendation(favorite);
        document.getElementById('results-section').scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
};

window.removeFavorite = function(name, mood) {
    if (confirm('Remove this hobby from favorites?')) {
        const favorites = getFavorites();
        const filtered = favorites.filter(fav => 
            !(fav.name === name && fav.mood === mood)
        );
        localStorage.setItem('hobbyFavorites', JSON.stringify(filtered));
        loadFavorites();
        showNotification('Hobby removed from favorites', 'info');
    }
};

function shareHobby(hobby) {
    const shareText = `Check out this hobby: ${hobby.name}!\n\n` +
                     `Difficulty: ${hobby.difficulty}\n\n` +
                     `Materials needed:\n${hobby.materials.join('\n')}\n\n` +
                     `Instructions:\n${hobby.instructions.map((inst, i) => `${i + 1}. ${inst}`).join('\n')}`;
    
    if (navigator.share) {
        navigator.share({
            title: `Hobby Recommendation: ${hobby.name}`,
            text: shareText
        }).catch(err => {
            console.log('Error sharing:', err);
            copyToClipboard(shareText);
        });
    } else {
        copyToClipboard(shareText);
    }
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('Hobby details copied to clipboard!', 'success');
    }).catch(err => {
        console.error('Failed to copy:', err);
        showNotification('Failed to copy. Please try again.', 'error');
    });
}

// Navigation
function setupNavigation() {
    const homeLink = document.querySelector('a[href="#home"]');
    const favoritesLink = document.getElementById('favorites-link');
    
    homeLink.addEventListener('click', (e) => {
        e.preventDefault();
        showHome();
    });
    
    favoritesLink.addEventListener('click', (e) => {
        e.preventDefault();
        showFavorites();
    });
}

function showHome() {
    document.getElementById('home').scrollIntoView({ behavior: 'smooth' });
    document.getElementById('favorites-section').style.display = 'none';
    document.querySelector('a[href="#home"]').classList.add('active');
    document.getElementById('favorites-link').classList.remove('active');
}

function showFavorites() {
    loadFavorites();
    document.getElementById('favorites-section').style.display = 'block';
    document.getElementById('favorites-section').scrollIntoView({ behavior: 'smooth' });
    document.getElementById('favorites-link').classList.add('active');
    document.querySelector('a[href="#home"]').classList.remove('active');
}

// Notification system
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'var(--success)' : type === 'error' ? '#F44336' : 'var(--accent)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        max-width: 300px;
    `;
    notification.textContent = message;
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    if (!document.querySelector('style[data-notification]')) {
        style.setAttribute('data-notification', 'true');
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease-out reverse';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

