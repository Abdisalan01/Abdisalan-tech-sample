import { chromium } from 'playwright';
import { mkdirSync } from 'fs';

mkdirSync('screenshots', { recursive: true });

const EXE = 'C:\\Users\\HP\\AppData\\Local\\ms-playwright\\chromium-1228\\chrome-win64\\chrome.exe';
const browser = await chromium.launch({ executablePath: EXE });
const page = await browser.newPage();
await page.setViewportSize({ width: 1280, height: 800 });

// Home - slide 1
await page.goto('http://localhost:5175/', { waitUntil: 'networkidle' });
await page.screenshot({ path: 'screenshots/home_slide1.png' });
console.log('home slide 1');

// Home - slide 2
await page.click('button[aria-label="Next slide"]');
await page.waitForTimeout(800);
await page.screenshot({ path: 'screenshots/home_slide2.png' });
console.log('home slide 2');

// Home - slide 3
await page.click('button[aria-label="Next slide"]');
await page.waitForTimeout(800);
await page.screenshot({ path: 'screenshots/home_slide3.png' });
console.log('home slide 3');

// Team
await page.goto('http://localhost:5175/team', { waitUntil: 'networkidle' });
await page.screenshot({ path: 'screenshots/team_new.png' });
console.log('team');

await browser.close();
console.log('done');
