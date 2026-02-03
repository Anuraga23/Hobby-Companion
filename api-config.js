// API Configuration
// Using Groq API - Free tier with 14,400 requests/day
const API_CONFIG = {
    GROQ_API_KEY: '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 ',
    GROQ_API_URL: 'https://api.groq.com/openai/v1/chat/completions',
    MODEL: 'llama-3.3-70b-versatile'  // Latest supported model
};

// Function to get API key
function getGroqApiKey() {
    return API_CONFIG.GROQ_API_KEY;
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { API_CONFIG, getGeminiApiKey };
}

