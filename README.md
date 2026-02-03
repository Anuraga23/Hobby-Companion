# HobbyHub - Professional Hobby Recommendation Web Application

A modern, responsive web application that helps users discover personalized hobbies based on their mood, available time, energy level, and preferences. Features an integrated AI chatbot powered by Google's Gemini API.

## Features

### Core Functionality
- **Mood-Based Recommendations**: Select from 8 different moods (Happy, Stressed, Bored, Energetic, Calm, Creative, Social, Reflective)
- **Time-Aware Suggestions**: Choose from 15 minutes, 30 minutes, 1 hour, or 2+ hours
- **Energy Level Filtering**: Adjust energy level (Low/Medium/High) for personalized results
- **Indoor/Outdoor Preference**: Toggle between indoor, outdoor, or both preferences
- **Detailed Hobby Information**: Each recommendation includes:
  - Required materials checklist
  - Step-by-step instructions
  - Difficulty level indicator

### AI Chatbot Integration
- **Gemini API Powered**: Real-time AI responses using Google's Gemini Pro model
- **Context-Aware**: Chatbot understands current user preferences and mood
- **Smooth UI**: Floating action button with slide-in panel interface
- **Conversation History**: Maintains chat history during session

### Additional Features
- **Favorites System**: Save favorite hobbies to localStorage
- **Share Functionality**: Share hobby recommendations via native share API or clipboard
- **Print Support**: Print-friendly hobby instructions
- **Responsive Design**: Mobile-first approach with beautiful UI
- **Accessibility**: ARIA labels and keyboard navigation support

## Project Structure

```
/project-root
  /index.html          # Main HTML file
  /styles
    - main.css         # All styling (Shuttle theme)
  /scripts
    - app.js           # Main application logic
    - chatbot.js       # Gemini API integration
    - recommendations.js # Hobby database and recommendation logic
  /config
    - api-config.js    # API key configuration
  /assets
    /icons             # Icon assets (SVG icons are inline)
    /images            # Image assets
  /README.md           # This file
```

## Setup Instructions

1. **Clone or Download** the project files to your local machine

2. **API Key Configuration**
   - The Gemini API key is currently stored in `config/api-config.js`
   - For production, consider:
     - Using environment variables
     - Implementing a secure backend to handle API calls
     - Never commit API keys to version control

3. **Open the Application**
   - Simply open `index.html` in a modern web browser
   - Or use a local development server:
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js (http-server)
     npx http-server
     ```

4. **Access the Application**
   - Open your browser and navigate to `http://localhost:8000` (or your chosen port)
   - The application works entirely client-side

## Usage

1. **Get a Hobby Recommendation**:
   - Select your current mood from the mood cards
   - Choose how much time you have available
   - Adjust energy level (optional)
   - Select indoor/outdoor preference (optional)
   - Click "Find My Hobby"

2. **Interact with Chatbot**:
   - Click the floating chat icon in the bottom-right corner
   - Ask questions about hobbies, activities, or get personalized advice
   - The chatbot uses your current preferences for context-aware responses

3. **Save Favorites**:
   - Click the bookmark icon on any hobby recommendation
   - View saved favorites from the navigation menu

4. **Share Hobbies**:
   - Click the share icon to share hobby details
   - Works with native share API or clipboard fallback

## Color Palette (Shuttle Theme)

- **Primary**: #5B6D7A (Shuttle Gray-Blue)
- **Secondary**: #7B8FA3 (Light Shuttle)
- **Accent**: #4A90E2 (Professional Blue)
- **Background**: #F5F7FA (Light Gray)
- **Text**: #2C3E50 (Dark Slate)
- **Success**: #4CAF50 (Green)

## Technical Details

### Technologies Used
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid and Flexbox
- **JavaScript (ES6+)**: Vanilla JavaScript, no frameworks required
- **Google Gemini API**: AI chatbot integration

### Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

### API Integration
The application uses Google's Gemini Pro API for chatbot functionality:
- Endpoint: `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent`
- Method: POST
- Authentication: API key in query parameter

## Security Notes

⚠️ **Important**: The current implementation includes the API key in the client-side code. For production use:

1. **Never expose API keys in client-side code**
2. Implement a backend proxy to handle API calls
3. Use environment variables for sensitive configuration
4. Implement rate limiting and request validation
5. Consider using API key restrictions in Google Cloud Console

## Customization

### Adding New Hobbies
Edit `scripts/recommendations.js` and add entries to the `HOBBY_DATABASE` object following the existing structure.

### Styling
All styles are in `styles/main.css`. The color palette can be modified via CSS variables in the `:root` selector.

### Chatbot Behavior
Modify `scripts/chatbot.js` to adjust chatbot prompts, context building, or response handling.

## License

This project is provided as-is for educational and personal use.

## Support

For issues or questions:
1. Check browser console for errors
2. Verify API key is valid and has proper permissions
3. Ensure CORS is properly configured if using a backend proxy
4. Check network connectivity for API calls

---

Built with ❤️ for hobby enthusiasts everywhere!

