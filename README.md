# Vantage Hair Studio - Vercel Deployment Guide

This project is optimized for deployment on Vercel as a React Single Page Application (SPA).

## Deployment Steps

1.  **Push to GitHub**: Push your code to a GitHub repository.
2.  **Import to Vercel**:
    *   Log in to [Vercel](https://vercel.com).
    *   Click **"Add New"** > **"Project"**.
    *   Import your GitHub repository.
3.  **Configure Project Settings**:
    *   **Framework Preset**: Vercel should automatically detect **Vite**.
    *   **Build Command**: `npm run build`
    *   **Output Directory**: `dist`
4.  **Environment Variables**:
    *   If you are using any features that require an API key (like Gemini), add `GEMINI_API_KEY` in the **Environment Variables** section of your Vercel project settings.
5.  **Deploy**: Click **"Deploy"**.

## What's Included for Vercel?

*   **`vercel.json`**: Configured to handle client-side routing. This ensures that refreshing the page on routes like `/book` or `/services` works correctly without 404 errors.
*   **Vite Optimization**: The build process is already tuned for production-ready static assets.
