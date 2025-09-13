import.meta.env;

const config = {
  BACKEND_URL: import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000',
  API_ENDPOINTS: {
    AI_CHAT: '/api/ai'
  },
  ENV: import.meta.env.MODE || 'development'
};

if (config.ENV === 'development') {
  console.log('Frontend Config:', {
    BACKEND_URL: config.BACKEND_URL,
    ENV: config.ENV
  });
}

export default config;
