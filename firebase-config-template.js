// Firebase Configuration
// This file uses environment variables or falls back to defaults
// Make sure to set environment variables in production

function getFirebaseConfig() {
    // Check if we're in a browser environment with support for environment variables
    if (typeof process !== 'undefined' && process.env) {
        return {
            apiKey: process.env.FIREBASE_API_KEY || 'your-api-key-here',
            authDomain: process.env.FIREBASE_AUTH_DOMAIN || 'your-project.firebaseapp.com',
            projectId: process.env.FIREBASE_PROJECT_ID || 'your-project-id',
            storageBucket: process.env.FIREBASE_STORAGE_BUCKET || 'your-project.storage.app',
            messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || 'your-sender-id',
            appId: process.env.FIREBASE_APP_ID || 'your-app-id',
            measurementId: process.env.FIREBASE_MEASUREMENT_ID || 'your-measurement-id'
        };
    }
    
    // For browser environments, you might need to set these at build time
    // or use a different approach like build-time replacement
    return {
        apiKey: "AIzaSyCZe6sMz00b1v2auatde8DUH-CP-RUQSsE",
        authDomain: "chatbot-2c117.firebaseapp.com",
        projectId: "chatbot-2c117",
        storageBucket: "chatbot-2c117.firebasestorage.app",
        messagingSenderId: "393139934548",
        appId: "1:393139934548:web:9c5eae47c2416aac1324c1",
        measurementId: "G-23ZWX8GNM0"
    };
}

// Export for use in your application
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { getFirebaseConfig };
}

// For browser environments
if (typeof window !== 'undefined') {
    window.getFirebaseConfig = getFirebaseConfig;
}