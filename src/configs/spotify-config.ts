import * as dotenv from 'dotenv';

dotenv.config();

export const authConfig = {
  clientId: process.env.SPOTIFY_CLIENT_ID || '5c2642022d7548daba6ef9ab5e187854',
  clientSecret: process.env.SPOTIFY_CLIENT_SECRET || 'ca1e4505e34e46da99ac1a323d6cb0f0',
  authUrl: process.env.SPOTIFY_AUTH_URL || 'https://accounts.spotify.com/authorize',
  tokenUrl: process.env.SPOTIFY_TOKEN_URL || 'https://accounts.spotify.com/api/token'
};

export const apiConfig = {
  url: process.env.SPOTIFY_API_URL || 'https://api.spotify.com/v1',
  pollingDelayMs: Number.parseInt(process.env.SPOTIFY_POLLING_DELAY_MS || '1000')
};
