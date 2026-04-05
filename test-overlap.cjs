const { chromium } = require('playwright');

(async () => {
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext({ viewport: { width: 1200, height: 800 } });
    const page = await context.newPage();
    
    await page.goto('http://localhost:5173/');
    await page.waitForTimeout(2000);
    
    // Find Over Ons link and scroll to it
    const box = await page.evaluate(() => {
        const links = Array.from(document.querySelectorAll('a'));
        const overOns = links.find(l => l.innerText === 'Over Ons');
        if (!overOns) return "Link not found";
        
        // INSTANT scroll to center
        overOns.scrollIntoView({ behavior: 'instant', block: 'center', inline: 'center' });
        
        return "Scrolled";
    });
    
    await page.waitForTimeout(1000);
    
    const diag = await page.evaluate(() => {
        const links = Array.from(document.querySelectorAll('a'));
        const overOns = links.find(l => l.innerText === 'Over Ons');
        if (!overOns) return "Link not found";
        
        const rect = overOns.getBoundingClientRect();
        const centerX = rect.x + rect.width / 2;
        const centerY = rect.y + rect.height / 2;
        
        const topElement = document.elementFromPoint(centerX, centerY);
        
        return {
            x: rect.x,
            y: rect.y,
            width: rect.width,
            height: rect.height,
            centerX,
            centerY,
            topElementTag: topElement ? topElement.tagName : null,
            topElementClass: topElement ? topElement.className : null,
            topElementId: topElement ? topElement.id : null,
            topElementText: topElement ? topElement.innerText : null,
            isSame: topElement === overOns,
            isContained: overOns.contains(topElement)
        };
    });
    
    console.log("Diagnostic info for 'Over Ons' link:", JSON.stringify(diag, null, 2));
    await browser.close();
})();
