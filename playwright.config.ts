import { defineConfig, devices } from '@playwright/test';
import { existsSync } from 'node:fs';

const PORT = 4321;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const localChrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const executablePath = !process.env.CI && existsSync(localChrome) ? localChrome : undefined;

export default defineConfig({
    testDir: './tests',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 1 : 0,
    expect: { timeout: 10_000 },
    reporter: [['list'], ['html', { open: 'never' }]],
    outputDir: 'test-results',
    workers: process.env.CI ? 2 : 3,
    use: {
        baseURL: BASE_URL,
        trace: 'retain-on-failure',
        actionTimeout: 15_000,
        launchOptions: executablePath ? { executablePath } : {}
    },
    webServer: {
        command: `pnpm build && pnpm preview --port ${PORT} --host 127.0.0.1`,
        port: PORT,
        reuseExistingServer: !process.env.CI,
        timeout: 180_000
    },
    projects: [
        {
            name: 'chromium',
            testIgnore: /reduced-motion\.spec\.ts/,
            use: {
                ...devices['Desktop Chrome'],
                viewport: { width: 1440, height: 900 }
            }
        },
        {
            name: 'reduced-motion',
            testMatch: /reduced-motion\.spec\.ts/,
            use: {
                ...devices['Desktop Chrome'],
                viewport: { width: 1440, height: 900 },
                contextOptions: { reducedMotion: 'reduce' }
            }
        }
    ]
});
