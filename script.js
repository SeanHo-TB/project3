/* ===================================
// claude-template-fix: leaks-v1
   Quest Tracker API - JavaScript
   W3.5 API Integration Mastery
   Project 03 Template
   =================================== */

// ==========================================
// API CONFIGURATION (✅ Pre-built)
// ==========================================

const API_CONFIG = {
    baseURL: 'https://jsonplaceholder.typicode.com',
    endpoints: {
        todos: '/todos',
        users: '/users'
    },
    // Simulated authentication token
    authToken: 'demo-token-12345-abcdef'
};

// ==========================================
// DOM ELEMENTS (✅ Pre-built)
// ==========================================

// Buttons
const createBtn = document.getElementById('createBtn');
const refreshBtn = document.getElementById('refreshBtn');
const closeModalBtn = document.getElementById('closeModal');
const cancelBtn = document.getElementById('cancelBtn');
const dismissErrorBtn = document.getElementById('dismissError');

// Form elements
const questForm = document.getElementById('questForm');
const questTitle = document.getElementById('questTitle');
const questDescription = document.getElementById('questDescription');
const questPriority = document.getElementById('questPriority');
const questStatus = document.getElementById('questStatus');
const questCategory = document.getElementById('questCategory');

// Filter/Search elements
const searchInput = document.getElementById('searchInput');
const statusFilter = document.getElementById('statusFilter');
const priorityFilter = document.getElementById('priorityFilter');

// Display elements
const questList = document.getElementById('questList');
const loadingSpinner = document.getElementById('loadingSpinner');
const errorMessage = document.getElementById('errorMessage');
const errorText = document.getElementById('errorText');
const successMessage = document.getElementById('successMessage');
const successText = document.getElementById('successText');
const emptyState = document.getElementById('emptyState');
const questModal = document.getElementById('questModal');
const modalOverlay = document.getElementById('modalOverlay');
const modalTitle = document.getElementById('modalTitle');
const submitBtn = document.getElementById('submitBtn');

// Stats elements
const totalQuestsEl = document.getElementById('totalQuests');
const activeQuestsEl = document.getElementById('activeQuests');
const completedQuestsEl = document.getElementById('completedQuests');

// ==========================================
// STATE MANAGEMENT (✅ Pre-built)
// ==========================================

let quests = [];
let currentEditId = null;
const STORAGE_KEY = 'questTrackerData';

// ==========================================
// HELPER FUNCTIONS (✅ Pre-built)
// ==========================================

/**
 * Show loading spinner
 */
function showLoading() {
    loadingSpinner.classList.remove('hidden');
    questList.classList.add('hidden');
    emptyState.classList.add('hidden');
}

/**
 * Hide loading spinner
 */
function hideLoading() {
    loadingSpinner.classList.add('hidden');
}

/**
 * Display error message to user
 */
function showError(message) {
    errorText.textContent = message;
    errorMessage.classList.remove('hidden');
    setTimeout(() => {
        errorMessage.classList.add('hidden');
    }, 5000);
}

/**
 * Display success message to user
 */
function showSuccess(message) {
    successText.textContent = message;
    successMessage.classList.remove('hidden');
    setTimeout(() => {
        successMessage.classList.add('hidden');
    }, 3000);
}

/**
 * Open the create/edit modal
 */
function openModal(editMode = false, quest = null) {
    if (editMode && quest) {
        modalTitle.textContent = 'Edit Quest';
        submitBtn.textContent = 'Update Quest';
        currentEditId = quest.id;

        questTitle.value = quest.title;
        questDescription.value = quest.description || '';
        questPriority.value = quest.priority;
        questStatus.value = quest.status;
        questCategory.value = quest.category || '';
    } else {
        modalTitle.textContent = 'Create New Quest';
        submitBtn.textContent = 'Create Quest';
        currentEditId = null;
        questForm.reset();
    }

    questModal.classList.remove('hidden');
    modalOverlay.classList.remove('hidden');
}

/**
 * Close the create/edit modal
 */
function closeModal() {
    questModal.classList.add('hidden');
    modalOverlay.classList.add('hidden');
    questForm.reset();
    currentEditId = null;
}

/**
 * Update statistics display
 */
function updateStats() {
    const total = quests.length;
    const active = quests.filter(q => q.status === 'active').length;
    const completed = quests.filter(q => q.status === 'completed').length;

    totalQuestsEl.textContent = total;
    activeQuestsEl.textContent = active;
    completedQuestsEl.textContent = completed;
}

/**
 * Get priority badge class
 */
function getPriorityClass(priority) {
    return `badge-priority-${priority}`;
}

/**
 * Get status badge class
 */
function getStatusClass(status) {
    return `badge-status-${status}`;
}

/**
 * Format date for display
 */
function formatDate(dateString) {
    if (!dateString) return 'No date';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

/**
 * Generate unique ID for new quests
 */
function generateId() {
    return Date.now() + Math.random().toString(36).substr(2, 9);
}

// ==========================================
// LOCAL STORAGE FUNCTIONS (✅ Pre-built)
// ==========================================

/**
 * Save quests to localStorage
 */
function saveToLocalStorage() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(quests));
    } catch (error) {
        console.error('Error saving to localStorage:', error);
        showError('Failed to save data locally');
    }
}

/**
 * Load quests from localStorage
 */
function loadFromLocalStorage() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        if (data) {
            quests = JSON.parse(data);
            displayQuests();
            updateStats();
        }
    } catch (error) {
        console.error('Error loading from localStorage:', error);
    }
}

// ==========================================
// API FUNCTIONS (⚠️ STUDENT TODOs)
// ==========================================

// TODO 1: createQuest
async function createQuest(questData) {
    try {
        showLoading();

        const response = await fetch(`${API_CONFIG.baseURL}${API_CONFIG.endpoints.todos}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_CONFIG.authToken}`
            },
            body: JSON.stringify(questData)
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const now = new Date().toISOString();
        const newQuest = {
            ...questData,
            id: generateId(),
            createdAt: now,
            updatedAt: now
        };

        quests.unshift(newQuest);
        saveToLocalStorage();
        displayQuests();
        showSuccess('Quest created successfully!');
        closeModal();
    } catch (error) {
        console.error('Error creating quest:', error);
        showError('Failed to create quest.');
    } finally {
        hideLoading();
    }
}

// TODO 2: getQuests
async function getQuests() {
    try {
        showLoading();
        const savedData = localStorage.getItem(STORAGE_KEY);
        if (savedData) {
            quests = JSON.parse(savedData);
            displayQuests();
            updateStats();
            hideLoading();
            return quests;
        }

        const response = await fetch(`${API_CONFIG.baseURL}${API_CONFIG.endpoints.todos}?_limit=10`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        const now = new Date().toISOString();

        quests = data.map(todo => ({
            id: todo.id.toString(),
            title: todo.title,
            description: '',
            priority: 'medium',
            status: todo.completed ? 'completed' : 'active',
            category: 'General',
            createdAt: now,
            updatedAt: now
        }));

        saveToLocalStorage();
        displayQuests();
        updateStats();
        hideLoading();
        return quests;
    } catch (error) {
        hideLoading();
        console.error('Error fetching quests:', error);
        showError('Failed to load quests.');
        loadFromLocalStorage();
    }
}

// TODO 3: updateQuest
async function updateQuest(id, updates) {
    try {
        showLoading();

        const response = await fetch(`${API_CONFIG.baseURL}${API_CONFIG.endpoints.todos}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_CONFIG.authToken}`
            },
            body: JSON.stringify(updates)
        });

        const index = quests.findIndex(q => q.id == id);
        if (index !== -1) {
            quests[index] = {
                ...quests[index],
                ...updates,
                updatedAt: new Date().toISOString()
            };
            saveToLocalStorage();
            displayQuests();
            showSuccess('Quest updated successfully!');
        }

        closeModal();
    } catch (error) {
        console.error('Error updating quest:', error);
        showError('Failed to update quest.');
    } finally {
        hideLoading();
    }
}

// TODO 4: deleteQuest
async function deleteQuest(id) {
    if (!confirm('Are you sure you want to delete this quest?')) return;
    try {
        showLoading();

        await fetch(`${API_CONFIG.baseURL}${API_CONFIG.endpoints.todos}/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${API_CONFIG.authToken}`
            }
        });

        quests = quests.filter(q => q.id != id);
        saveToLocalStorage();
        displayQuests();
        showSuccess('Quest deleted successfully!');
    } catch (error) {
        console.error('Error deleting quest:', error);
        showError('Failed to delete quest.');
    } finally {
        hideLoading();
    }
}

// ==========================================
// DISPLAY FUNCTIONS (✅ Pre-built)
// ==========================================

/**
 * Create HTML for a single quest card using safe DOM methods
 */
function createQuestCard(quest) {
    const card = document.createElement('div');
    card.className = 'quest-card';

    // Quest Header
    const header = document.createElement('div');
    header.className = 'quest-header';
    const title = document.createElement('h3');
    title.className = 'quest-title';
    title.textContent = quest.title;
    header.appendChild(title);

    // Badges
    const badges = document.createElement('div');
    badges.className = 'quest-badges';

    const statusBadge = document.createElement('span');
    statusBadge.className = `badge ${getStatusClass(quest.status)}`;
    statusBadge.textContent = quest.status;
    badges.appendChild(statusBadge);

    const priorityBadge = document.createElement('span');
    priorityBadge.className = `badge ${getPriorityClass(quest.priority)}`;
    priorityBadge.textContent = quest.priority;
    badges.appendChild(priorityBadge);

    if (quest.category) {
        const categoryBadge = document.createElement('span');
        categoryBadge.className = 'badge';
        categoryBadge.textContent = quest.category;
        badges.appendChild(categoryBadge);
    }

    // Description
    let description = null;
    if (quest.description) {
        description = document.createElement('p');
        description.className = 'quest-description';
        description.textContent = quest.description;
    }

    // Meta information
    const meta = document.createElement('div');
    meta.className = 'quest-meta';
    let metaText = `Created: ${formatDate(quest.createdAt)}`;
    if (quest.updatedAt !== quest.createdAt) {
        metaText += ` • Updated: ${formatDate(quest.updatedAt)}`;
    }
    meta.textContent = metaText;

    // Actions
    const actions = document.createElement('div');
    actions.className = 'quest-actions';

    const editBtn = document.createElement('button');
    editBtn.className = 'btn btn-secondary btn-small';
    editBtn.textContent = '✏️ Edit';
    editBtn.onclick = () => handleEdit(quest.id);

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn btn-danger btn-small';
    deleteBtn.textContent = '🗑️ Delete';
    deleteBtn.onclick = () => handleDelete(quest.id);

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    // Assemble card
    card.appendChild(header);
    card.appendChild(badges);
    if (description) card.appendChild(description);
    card.appendChild(meta);
    card.appendChild(actions);

    return card;
}

/**
 * Display all quests (with optional filtering)
 */
function displayQuests(questsToDisplay = quests) {
    questList.textContent = '';

    if (questsToDisplay.length === 0) {
        questList.classList.add('hidden');
        emptyState.classList.remove('hidden');
        return;
    }

    emptyState.classList.add('hidden');
    questList.classList.remove('hidden');

    questsToDisplay.forEach(quest => {
        const card = createQuestCard(quest);
        questList.appendChild(card);
    });

    updateStats();
}

// ==========================================
// FILTER & SEARCH FUNCTIONS (⚠️ STUDENT TODOs)
// ==========================================

// TODO 5: filterQuests
function filterQuests() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const statusValue = statusFilter.value;
    const priorityValue = priorityFilter.value;

    let filtered = quests.filter(quest => {
        const matchesSearch =
            quest.title.toLowerCase().includes(searchTerm) ||
            (quest.description && quest.description.toLowerCase().includes(searchTerm));

        const matchesStatus = statusValue === 'all' || quest.status === statusValue;
        const matchesPriority = priorityValue === 'all' || quest.priority === priorityValue;

        return matchesSearch && matchesStatus && matchesPriority;
    });

    displayQuests(filtered);
}

// TODO 6: resetFilters
function resetFilters() {
    searchInput.value = '';
    statusFilter.value = 'all';
    priorityFilter.value = 'all';
    displayQuests(quests);
}

// ==========================================
// EVENT HANDLERS (✅ Pre-built)
// ==========================================

/**
 * Handle form submission (create or update)
 */
function handleFormSubmit(e) {
    e.preventDefault();

    const questData = {
        title: questTitle.value.trim(),
        description: questDescription.value.trim(),
        priority: questPriority.value,
        status: questStatus.value,
        category: questCategory.value.trim()
    };

    if (!questData.title) {
        showError('Quest title is required');
        return;
    }

    if (currentEditId) {
        updateQuest(currentEditId, questData);
    } else {
        createQuest(questData);
    }
}

/**
 * Handle edit button click
 */
function handleEdit(id) {
    const quest = quests.find(q => q.id == id);
    if (quest) {
        openModal(true, quest);
    }
}

/**
 * Handle delete button click
 */
function handleDelete(id) {
    deleteQuest(id);
}

// ==========================================
// EVENT LISTENERS (✅ Pre-built)
// ==========================================

// Button clicks
createBtn.addEventListener('click', () => openModal(false));
refreshBtn.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    getQuests();
});
closeModalBtn.addEventListener('click', closeModal);
cancelBtn.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);
dismissErrorBtn.addEventListener('click', () => errorMessage.classList.add('hidden'));

// Form submission
questForm.addEventListener('submit', handleFormSubmit);

// Search and filter
searchInput.addEventListener('input', filterQuests);
statusFilter.addEventListener('change', filterQuests);
priorityFilter.addEventListener('change', filterQuests);

// TODO 7: initializeApp
async function initializeApp() {
    console.log('Quest Tracker initialized — base URL:', API_CONFIG.baseURL);
    await getQuests();
}

// Run initialization when DOM is ready
document.addEventListener('DOMContentLoaded', initializeApp);

// ==========================================
// SAMPLE DATA FOR TESTING (✅ Pre-built)
// ==========================================

/**
 * Create sample quests for testing (optional helper)
 */
function createSampleQuests() {
    const samples = [
        {
            id: generateId(),
            title: 'Complete W3.5 Project',
            description: 'Build a Quest Tracker API with full CRUD functionality',
            priority: 'high',
            status: 'active',
            category: 'Learning',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        },
        {
            id: generateId(),
            title: 'Practice API Integration',
            description: 'Work with JSONPlaceholder to understand REST APIs',
            priority: 'medium',
            status: 'active',
            category: 'Practice',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        },
        {
            id: generateId(),
            title: 'Master async/await',
            description: 'Understand asynchronous JavaScript patterns',
            priority: 'urgent',
            status: 'pending',
            category: 'Learning',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        }
    ];

    quests = samples;
    saveToLocalStorage();
    displayQuests();
    updateStats();
    showSuccess('Sample quests created!');
}