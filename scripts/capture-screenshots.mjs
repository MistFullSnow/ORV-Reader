import { spawn } from 'child_process';
import http from 'http';
import fs from 'fs';
import path from 'path';

const CHROME_PATH = '/home/mistfullsnow/.local/bin/google-chrome';
const PORT = 9222;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function getDebuggerUrl() {
  for (let i = 0; i < 30; i++) {
    try {
      const data = await new Promise((resolve, reject) => {
        http.get(`http://127.0.0.1:${PORT}/json/version`, (res) => {
          let body = '';
          res.on('data', (chunk) => (body += chunk));
          res.on('end', () => resolve(body));
        }).on('error', reject);
      });
      const json = JSON.parse(data);
      if (json.webSocketDebuggerUrl) return json.webSocketDebuggerUrl;
    } catch (e) {
      await sleep(200);
    }
  }
  throw new Error('Chrome debugger not available');
}

async function createTarget(url) {
  const data = await new Promise((resolve, reject) => {
    http.get(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent(url)}`, (res) => {
      let body = '';
      res.on('data', (chunk) => (body += chunk));
      res.on('end', () => resolve(body));
    }).on('error', reject);
  });
  return JSON.parse(data);
}

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.id = 1;
    this.callbacks = new Map();
  }

  async connect() {
    const { default: WebSocket } = await import('ws').catch(async () => {
      // If ws not available, use node internal if supported or install
      return { default: null };
    });

    // In modern node (v22), globalThis.WebSocket is built-in!
    const WSClass = globalThis.WebSocket || WebSocket;
    this.ws = new WSClass(this.wsUrl);

    await new Promise((resolve, reject) => {
      this.ws.onopen = resolve;
      this.ws.onerror = reject;
    });

    this.ws.onmessage = (event) => {
      const msg = JSON.parse(typeof event.data === 'string' ? event.data : event.data.toString());
      if (msg.id && this.callbacks.has(msg.id)) {
        const { resolve, reject } = this.callbacks.get(msg.id);
        this.callbacks.delete(msg.id);
        if (msg.error) reject(msg.error);
        else resolve(msg.result);
      }
    };
  }

  send(method, params = {}) {
    const id = this.id++;
    return new Promise((resolve, reject) => {
      this.callbacks.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  close() {
    if (this.ws) this.ws.close();
  }
}

async function capture() {
  console.log('🚀 Launching Headless Chrome for screenshot capture...');
  const chromeProcess = spawn(
    CHROME_PATH,
    [
      '--headless',
      '--no-sandbox',
      '--disable-gpu',
      `--remote-debugging-port=${PORT}`,
      '--window-size=1280,900',
      'about:blank',
    ],
    { stdio: 'ignore' }
  );

  try {
    await sleep(1000);
    const artifactsDir = '/home/mistfullsnow/.gemini/antigravity/brain/a9588e0d-bea0-4aa5-ad58-b413c0d6edc2';

    // 1. Desktop Landing Screenshot
    console.log('📸 Capturing 1: Desktop Landing Page...');
    let target = await createTarget('https://eager-volta-seven.vercel.app');
    let client = new CDPClient(target.webSocketDebuggerUrl);
    await client.connect();
    await client.send('Page.enable');
    await client.send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 2, mobile: false });
    await sleep(2500);
    let screenshot = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(artifactsDir, 'screenshot_landing_desktop.png'), Buffer.from(screenshot.data, 'base64'));
    client.close();

    // 2. Mobile Landing View (Galaxy S25 Ultra dimensions)
    console.log('📸 Capturing 2: Mobile Landing Page (S25 Ultra)...');
    target = await createTarget('https://eager-volta-seven.vercel.app');
    client = new CDPClient(target.webSocketDebuggerUrl);
    await client.connect();
    await client.send('Page.enable');
    await client.send('Emulation.setDeviceMetricsOverride', { width: 412, height: 915, deviceScaleFactor: 2.5, mobile: true });
    await sleep(2500);
    screenshot = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(artifactsDir, 'screenshot_landing_mobile.png'), Buffer.from(screenshot.data, 'base64'));
    client.close();

    // 3. Chapter 3 Cinematic Reading View (Scenario Window & Constellation)
    console.log('📸 Capturing 3: Chapter 3 Cinematic Reading View...');
    target = await createTarget('https://eager-volta-seven.vercel.app/read/3');
    client = new CDPClient(target.webSocketDebuggerUrl);
    await client.connect();
    await client.send('Page.enable');
    await client.send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 900, deviceScaleFactor: 2, mobile: false });
    await sleep(2000);
    // Scroll down to scenario window
    await client.send('Runtime.evaluate', {
      expression: `
        const scenario = document.querySelector('.orv_window, [class*="gradient-to-br"]');
        if (scenario) {
          scenario.scrollIntoView({ behavior: 'instant', block: 'center' });
        } else {
          window.scrollTo(0, 1100);
        }
      `,
    });
    await sleep(1000);
    screenshot = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(artifactsDir, 'screenshot_chapter3_cinematic.png'), Buffer.from(screenshot.data, 'base64'));
    client.close();

    // 4. Chapter 3 Interactive Mode View (Live Stream HUD, Interactive Terminal)
    console.log('📸 Capturing 4: Chapter 3 Interactive Mode...');
    target = await createTarget('https://eager-volta-seven.vercel.app/read/3');
    client = new CDPClient(target.webSocketDebuggerUrl);
    await client.connect();
    await client.send('Page.enable');
    await client.send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 900, deviceScaleFactor: 2, mobile: false });
    await sleep(1500);
    await client.send('Runtime.evaluate', {
      expression: `
        try {
          const stored = JSON.parse(localStorage.getItem('orv_reader_state_v2') || '{}');
          stored.settings = stored.settings || {};
          stored.settings.readingMode = 'interactive';
          localStorage.setItem('orv_reader_state_v2', JSON.stringify(stored));
          location.reload();
        } catch(e) {}
      `,
    });
    await sleep(2500);
    await client.send('Runtime.evaluate', {
      expression: `
        const el = document.querySelector('[class*="border-sky-500/60"]');
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
        else window.scrollTo(0, 1100);
      `,
    });
    await sleep(1000);
    screenshot = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(artifactsDir, 'screenshot_chapter3_interactive.png'), Buffer.from(screenshot.data, 'base64'));
    client.close();

    // 5. Chapter 2 Illustration View
    console.log('📸 Capturing 5: Chapter 2 Illustration View...');
    target = await createTarget('https://eager-volta-seven.vercel.app/read/2');
    client = new CDPClient(target.webSocketDebuggerUrl);
    await client.connect();
    await client.send('Page.enable');
    await client.send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 900, deviceScaleFactor: 2, mobile: false });
    await sleep(2000);
    await client.send('Runtime.evaluate', {
      expression: `
        const img = document.querySelector('figure img');
        if (img) img.scrollIntoView({ behavior: 'instant', block: 'center' });
        else window.scrollTo(0, 750);
      `,
    });
    await sleep(1000);
    screenshot = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(artifactsDir, 'screenshot_chapter2_illustration.png'), Buffer.from(screenshot.data, 'base64'));
    client.close();

    console.log('✅ All 5 high-resolution screenshots captured and saved to artifacts directory!');
  } finally {
    chromeProcess.kill();
  }
}

capture().catch((err) => {
  console.error('Error capturing screenshots:', err);
  process.exit(1);
});
