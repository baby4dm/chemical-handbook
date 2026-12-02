// Base URL of the Spring Boot API.
// Set EXPO_PUBLIC_API_URL in mobile/.env (e.g. http://192.168.0.10:8080) —
// a phone can't reach "localhost" on your computer.
export const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:8080';

// OCR service (only used by PhotoPreviewSection; the main flow goes through the API).
export const OCR_URL = process.env.EXPO_PUBLIC_OCR_URL ?? 'http://localhost:8000';
