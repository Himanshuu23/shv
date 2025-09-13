# Environment Setup

## Frontend Environment Variables

1. Copy the example environment file:
   ```bash
   cp env.example .env
   ```

2. Update the `.env` file with your backend URL:
   ```
   REACT_APP_BACKEND_URL=http://localhost:4000
   ```

3. For production, update with your actual backend URL:
   ```
   REACT_APP_BACKEND_URL=https://your-backend-domain.com
   ```

## Backend Environment Variables

Make sure your backend has the following environment variables set:

```
OPENAI_API_KEY=your_openai_api_key_here
PORT=4000
```

## Usage

- Development: Uses `http://localhost:4000` by default
- Production: Set `REACT_APP_BACKEND_URL` to your production backend URL
- The frontend will automatically use the configured backend URL for all API calls