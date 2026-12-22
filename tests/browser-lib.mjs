import puppeteer from 'puppeteer-core';
import { existsSync, mkdirSync } from 'node:fs';
import { pathToFileURL, fileURLToPath } from 'node:url';
import path from 'node:path';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const shots = path.join(root, 'tests', 'shots'); mkdirSync(shots, { recursive: true });
export async function open({ w = 1600, h = 900 } = {}) {
  const exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(existsSync);
  const browser = await puppeteer.launch({ executablePath: exe, headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--autoplay-policy=no-user-gesture-required', '--mute-audio'], defaultViewport: { width: w, height: h } });
  const page = await browser.newPage(), errors = []; page.on('pageerror', e => errors.push('pageerror: ' + e.message)); page.on('console', m => { if (m.type() === 'error' || /THREE|WebGL/.test(m.text())) errors.push(m.type() + ': ' + m.text()); });
  await page.goto(pathToFileURL(path.join(root, 'index.html')).href); await page.waitForFunction('window.game && game.frames > 5', { timeout: 40000 });
  const shot = n => page.screenshot({ path: path.join(shots, n + '.png') }), wait = ms => new Promise(r => setTimeout(r, ms));
  return { browser, page, errors, shot, wait };
}
