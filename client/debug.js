const puppeteer = require('puppeteer');

(async () => {
    console.log('Launching browser...');
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    
    page.on('console', msg => {
        if (msg.type() === 'error') {
            console.log('BROWSER CONSOLE ERROR:', msg.text());
        }
    });
    
    page.on('pageerror', err => {
        console.log('BROWSER PAGE EXCEPTION:', err.toString());
    });

    try {
        console.log('Navigating to login...');
        await page.goto('http://localhost:5176/login');
        
        console.log('Filling form...');
        await page.waitForSelector('input[type="email"]');
        await page.type('input[type="email"]', 'employee@company.com');
        await page.type('input[type="password"]', 'password123');
        
        console.log('Submitting...');
        await Promise.all([
            page.waitForNavigation({ waitUntil: 'networkidle0', timeout: 10000 }).catch(() => {}),
            page.click('button[type="submit"]')
        ]);
        
        console.log('Current URL after login:', page.url());
        
        // Wait a bit to see if React crashes after mounting Dashboard
        await new Promise(r => setTimeout(r, 2000));
        
        const content = await page.content();
        if (content.includes('id="root"></div>') || content.includes('id="root"><div')) {
           console.log('Checking if root is empty...');
        }
        
    } catch (e) {
        console.error('Puppeteer script failed:', e);
    } finally {
        await browser.close();
    }
})();
