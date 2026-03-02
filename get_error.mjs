import puppeteer from 'puppeteer';

(async () => {
    try {
        console.log('Launching browser...');
        const browser = await puppeteer.launch({ headless: 'new' });
        const page = await browser.newPage();

        console.log('Navigating to http://localhost:5173...');
        await page.goto('http://localhost:5173', { waitUntil: 'domcontentloaded', timeout: 5000 });

        await new Promise(r => setTimeout(r, 2000));

        const innerText = await page.evaluate(() => {
            const viteOverlay = document.querySelector('vite-error-overlay');
            if (viteOverlay && viteOverlay.shadowRoot) {
                return 'VITE_OVERLAY: ' + viteOverlay.shadowRoot.textContent;
            }
            return 'BODY_TEXT: ' + document.body.innerText;
        });

        console.log(innerText);

        await browser.close();
        console.log('Done.');
    } catch (e) {
        console.log('NODE_ERROR:', e.message);
    }
})();
