/**
 * Launches Playwright's own Chromium (`npx playwright install chromium`).
 * Set CHROMIUM_PATH to use a different browser binary.
 */
import { chromium } from 'playwright';

export const launchBrowser = () =>
  chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
