// Chatbot functionality with Gemini API integration

class Chatbot {
    constructor() {
        this.messages = [];
        this.isOpen = false;
        this.isSending = false;
        this.apiKey = (typeof API_CONFIG !== 'undefined' && API_CONFIG.GROQ_API_KEY)
            ? API_CONFIG.GROQ_API_KEY
            : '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';
        this.apiUrl = (typeof API_CONFIG !== 'undefined' && API_CONFIG.GROQ_API_URL)
            ? API_CONFIG.GROQ_API_URL
            : 'https://api.groq.com/openai/v1/chat/completions';
        this.model = (typeof API_CONFIG !== 'undefined' && API_CONFIG.MODEL)
            ? API_CONFIG.MODEL
            : 'llama-3.3-70b-versatile';
        this.typingIndicator = null;
        this.initialGreeting = `Hello! I'm your Hobby Assistant. I can help you discover new hobbies, answer questions about activities, and provide personalized recommendations. What would you like to know?`;
        
        this.initializeElements();
        this.attachEventListeners();
        this.storeInitialGreeting();
    }
    
    initializeElements() {
        this.fab = document.getElementById('chat-fab');
        this.heroTrigger = document.getElementById('hero-chat-trigger');
        this.panel = document.getElementById('chatbot-panel');
        this.overlay = document.getElementById('chatbot-overlay');
        this.closeBtn = document.getElementById('chatbot-close');
        this.messagesContainer = document.getElementById('chatbot-messages');
        this.input = document.getElementById('chatbot-input');
        this.sendBtn = document.getElementById('chatbot-send');
        this.quickActions = document.getElementById('chatbot-quick-actions');
    }
    
    attachEventListeners() {
        // Open chatbot
        this.fab.addEventListener('click', (e) => {
            e.stopPropagation();
            this.openChatbot();
        });
        
        if (this.heroTrigger) {
            this.heroTrigger.addEventListener('click', (e) => {
                e.preventDefault();
                this.openChatbot();
            });
        }
        
        // Close chatbot
        if (this.closeBtn) {
            this.closeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                e.preventDefault();
                this.closeChatbot();
            });
        }
        
        if (this.overlay) {
            this.overlay.addEventListener('click', (e) => {
                e.stopPropagation();
                this.closeChatbot();
            });
        }
        
        // Send message
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });
        this.input.addEventListener('input', () => this.toggleSendAvailability());
        
        if (this.quickActions) {
            this.quickActions.addEventListener('click', (e) => {
                const chip = e.target.closest('[data-message]');
                if (!chip) return;
                e.preventDefault();
                this.input.value = chip.getAttribute('data-message');
                this.toggleSendAvailability();
                this.sendMessage();
            });
        }
        
        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.closeChatbot();
            }
        });
    }

    // Basic client-side hobby intent checker. Returns true if the user's
    // message appears to be asking for hobby suggestions or related activities.
    isHobbyRelated(text) {
        if (!text || typeof text !== 'string') return false;
        const t = text.toLowerCase();

        // Whitelist-style keywords that indicate hobby / activity intent
        const hobbyKeywords = [
            'hobby', 'hobbies', 'suggest', 'recommend', 'recommendation', 'ideas', 'idea',
            'activity', 'activities', 'project', 'projects', 'craft', 'crafts', 'diy', 'things to do'
        ];

        // Negative keywords that should not be treated as hobby requests
        const refuseKeywords = [
            'recipe', 'how to cook', 'how to bake', 'menu', 'restaurant', 'code solution', 'solve', 'programming', 'developer', 'salary', 'news', 'weather'
        ];

        // If any explicit refuse keywords are present, treat as non-hobby
        for (const k of refuseKeywords) {
            if (t.includes(k)) return false;
        }

        // If any hobby-like keyword is present, accept it
        for (const k of hobbyKeywords) {
            if (t.includes(k)) return true;
        }

        // As a conservative default, require explicit hobby cues — otherwise refuse
        return false;
    }

    // Detect explicit non-hobby domain requests that should be refused.
    // Returns true when the user's message clearly asks for coding, medical,
    // legal, cooking (as a recipe), or other professional/advice domains.
    shouldRefuse(text) {
        if (!text || typeof text !== 'string') return false;
        const t = text.toLowerCase();

        const refuseDomains = [
            'recipe', 'how to cook', 'how to bake', 'biryani', 'cook', 'cooking', 'recipe for',
            'programming', 'code', 'javascript', 'python', 'java', 'c++', 'compile', 'stack overflow', 'debug', 'error',
            'medical', 'doctor', 'diagnose', 'symptom', 'legal', 'lawyer', 'attorney', 'tax',
            'investment', 'stocks', 'trading', 'salary', 'news', 'weather'
        ];

        for (const k of refuseDomains) {
            if (t.includes(k)) return true;
        }

        return false;
    }
    
    openChatbot() {
        this.isOpen = true;
        this.panel.classList.add('active');
        this.overlay.classList.add('active');
        this.input.focus();
        
        // Scroll to bottom
        this.scrollToBottom();
    }
    
    closeChatbot() {
        this.isOpen = false;
        this.panel.classList.remove('active');
        this.overlay.classList.remove('active');
    }
    
    async sendMessage() {
        const message = this.input.value.trim();
        
        if (!message || this.isSending) {
            this.toggleSendAvailability();
            return;
        }

        // If the message explicitly requests non-hobby/professional domains,
        // refuse. Allow greetings, small talk, or ambiguous questions to proceed
        // so the model can reply naturally (or ask clarifying questions).
        if (this.shouldRefuse(message)) {
            // Show the user's original message in the conversation first,
            // then display the polite refusal so the chat history remains clear.
            this.addMessage(message, 'user');
            const refusal = "Sorry — I'm a Hobby Assistant. I only provide hobby suggestions and recommendations. Please ask about hobbies or activities.";
            this.addMessage(refusal, 'bot');
            this.input.value = '';
            this.toggleSendAvailability();
            return;
        }
        
        // Disable input and send button
        this.input.disabled = true;
        this.sendBtn.disabled = true;
        this.isSending = true;
        
        // Add user message to UI
        this.addMessage(message, 'user');
        
        // Clear input
        this.input.value = '';
        this.toggleSendAvailability();
        
        // Show loading indicator
        this.showLoading();
        
        try {
            // Send to Gemini API
            const response = await this.sendToGemini();
            
            // Hide loading indicator
            this.hideLoading();
            
            // Extract and display bot response
            const botMessage = this.extractResponse(response);
            this.addMessage(botMessage, 'bot');
            
        } catch (error) {
            console.error('Error sending message:', error);
            this.hideLoading();
            
            // Provide more helpful error messages
            let errorMessage = 'Sorry, I encountered an error. Please try again later.';
            if (error.message.includes('API Error')) {
                errorMessage = `Error: ${error.message}. Please check your API key and try again.`;
            } else if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
                errorMessage = 'Network error. Please check your internet connection and try again.';
            }
            
            this.addMessage(errorMessage, 'bot');
        } finally {
            // Re-enable input and send button
            this.input.disabled = false;
            this.isSending = false;
            this.toggleSendAvailability();
            this.input.focus();
        }
    }
    
    async sendToGemini() {
        // Format messages for Groq API (OpenAI-compatible format)
        const systemPrompt = this.buildSystemPrompt();
        const conversationMessages = this.buildConversationContents();
        
        const messages = [
            { role: 'system', content: systemPrompt },
            ...conversationMessages.map(msg => ({
                role: msg.role === 'user' ? 'user' : 'assistant',
                content: msg.parts[0].text
            }))
        ];
        
        const requestBody = {
            model: this.model,
            messages: messages,
            temperature: 0.8,
            top_p: 0.95,
            max_tokens: 512
        };
        
        const response = await fetch(this.apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${this.apiKey}`
            },
            body: JSON.stringify(requestBody)
        });
        
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            console.error('API Error Details:', errorData);
            throw new Error(`API Error: ${response.status} - ${errorData.error?.message || 'Unknown error'}`);
        }
        
        return await response.json();
    }
    
    buildSystemPrompt() {
        const currentMood = window.currentUserPreferences?.mood || '';
        const currentTime = window.currentUserPreferences?.time || '';
        const currentEnergy = window.currentUserPreferences?.energy || '';
        const currentPreference = window.currentUserPreferences?.preference || '';
        
        let context = `You are Hobby Hub, a cheerful conversational assistant who suggests hobbies and quick activities based on the user's mood, time, energy, and indoor/outdoor preference. Provide concise, actionable suggestions with optional materials or quick steps when helpful. `;
        
        if (currentMood || currentTime || currentEnergy || currentPreference) {
            context += `User context — `;
            if (currentMood) context += `Mood: ${currentMood}. `;
            if (currentTime) context += `Time available: ${currentTime} minutes. `;
            if (currentEnergy) {
                const energyLevels = { 1: 'low', 2: 'medium', 3: 'high' };
                context += `Energy: ${energyLevels[currentEnergy] || currentEnergy}. `;
            }
            if (currentPreference) context += `Preference: ${currentPreference}. `;
        }
        
        context += `Always be encouraging, avoid repeating the same ideas, and keep the tone warm and conversational. Focus responses on hobbies and activities, but you may respond naturally to greetings or small talk. If the user requests professional or detailed advice (medical, legal, financial, or technical programming help), politely state you cannot provide that and suggest asking a qualified professional or keeping the question hobby-focused.`;
        return context;
    }
    
    buildConversationContents() {
        return this.messages
            .filter(msg => msg.type === 'user' || msg.type === 'bot')
            .map(msg => ({
                role: msg.type === 'user' ? 'user' : 'model',
                parts: [{ text: msg.text }]
            }));
    }
    
    extractResponse(apiResponse) {
        try {
            // Log the response structure for debugging
            console.log('API Response:', apiResponse);
            
            // Groq API response format (OpenAI-compatible)
            if (apiResponse.choices && apiResponse.choices[0]) {
                const choice = apiResponse.choices[0];
                if (choice.message && choice.message.content) {
                    return choice.message.content;
                }
            }
            
            // Fallback if structure is different
            if (apiResponse.text) {
                return apiResponse.text;
            }
            
            // Additional fallback for different response structures
            if (apiResponse.response && apiResponse.response.text) {
                return apiResponse.response.text;
            }
            
            console.error('Unexpected API response structure:', apiResponse);
            return 'I apologize, but I had trouble processing that response. Could you try rephrasing your question?';
        } catch (error) {
            console.error('Error extracting response:', error);
            return 'I encountered an error processing the response. Please try again.';
        }
    }
    
    addMessage(text, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}-message`;
        
        if (type === 'bot') {
            const avatar = document.createElement('div');
            avatar.className = 'message-avatar';
            avatar.textContent = '🐼';
            messageDiv.appendChild(avatar);
        }
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.textContent = text;
        
        messageDiv.appendChild(contentDiv);
        this.messagesContainer.appendChild(messageDiv);
        
        // Store message
        this.messages.push({ text, type, timestamp: new Date() });
        
        // Scroll to bottom
        this.scrollToBottom();
    }
    
    showLoading() {
        this.showTypingIndicator();
    }
    
    hideLoading() {
        this.hideTypingIndicator();
    }
    
    showTypingIndicator() {
        if (this.typingIndicator) return;
        const indicator = document.createElement('div');
        indicator.className = 'message bot-message typing-indicator';
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.textContent = '🐼';
        
        const content = document.createElement('div');
        content.className = 'message-content typing-content';
        content.innerHTML = '<span></span><span></span><span></span>';
        
        indicator.appendChild(avatar);
        indicator.appendChild(content);
        this.messagesContainer.appendChild(indicator);
        this.typingIndicator = indicator;
        this.scrollToBottom();
    }
    
    hideTypingIndicator() {
        if (this.typingIndicator) {
            this.typingIndicator.remove();
            this.typingIndicator = null;
        }
    }
    
    scrollToBottom() {
        setTimeout(() => {
            this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
        }, 100);
    }
    
    toggleSendAvailability() {
        if (!this.sendBtn) return;
        const hasInput = this.input.value.trim().length > 0;
        this.sendBtn.disabled = !hasInput || this.isSending;
    }
    
    storeInitialGreeting() {
        if (!this.initialGreeting) return;
        this.messages.push({
            text: this.initialGreeting,
            type: 'bot',
            timestamp: new Date()
        });
    }
}

// Initialize chatbot when DOM is loaded
let chatbot;
document.addEventListener('DOMContentLoaded', () => {
    chatbot = new Chatbot();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Chatbot;
}

