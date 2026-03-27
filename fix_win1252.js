const fs = require('fs');
const path = require('path');

const dir = 'c:/Users/ah365/OneDrive/Desktop/New folder/911-esports-portfolio';

// Windows-1252 to byte mapping
const win1252 = {
    0x20ac: 0x80, 0x201a: 0x82, 0x0192: 0x83, 0x201e: 0x84,
    0x2026: 0x85, 0x2020: 0x86, 0x2021: 0x87, 0x02c6: 0x88,
    0x2030: 0x89, 0x0160: 0x8a, 0x2039: 0x8b, 0x0152: 0x8c,
    0x017d: 0x8e, 0x2018: 0x91, 0x2019: 0x92, 0x201c: 0x93,
    0x201d: 0x94, 0x2022: 0x95, 0x2013: 0x96, 0x2014: 0x97,
    0x02dc: 0x98, 0x2122: 0x99, 0x0161: 0x9a, 0x203a: 0x9b,
    0x0153: 0x9c, 0x017e: 0x9e, 0x0178: 0x9f
};

function decodeWin1252(str) {
    let buf = Buffer.alloc(str.length);
    for (let i = 0; i < str.length; i++) {
        let code = str.charCodeAt(i);
        if (code <= 0xFF) {
            buf[i] = code;
        } else if (win1252[code]) {
            buf[i] = win1252[code];
        } else {
            buf[i] = code & 0xFF;
        }
    }
    return buf.toString('utf8');
}

function fixEncoding(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    if (content.charCodeAt(0) === 0xFEFF) {
        content = content.slice(1);
    }
    // Check for mojibake
    if (content.includes('Ø') || content.includes('Ù') || content.includes('ðŸ')) {
        let dec = decodeWin1252(content);
        if (dec.includes('ا') || dec.includes('و') || dec.includes('ي') || dec.includes('م') || dec.includes('ال') || dec.includes('🚨') || dec.includes('ع')) {
            fs.writeFileSync(filePath, dec, 'utf8');
            console.log('Fixed:', path.basename(filePath));
        } else {
            console.log('Skipped (no Arabic detected post-decode):', path.basename(filePath));
        }
    }
}

function walkDir(currentPath) {
    const files = fs.readdirSync(currentPath);
    for (const file of files) {
        if (file === 'node_modules' || file === '.git' || file === '.gemini') continue;
        const fullPath = path.join(currentPath, file);
        if (fs.statSync(fullPath).isDirectory()) {
            walkDir(fullPath);
        } else if (fullPath.endsWith('.html') || fullPath.endsWith('.js') || fullPath.endsWith('.css') || fullPath.endsWith('.json')) {
            try {
                fixEncoding(fullPath);
            } catch (e) {
                console.error('Error with', fullPath, e.message);
            }
        }
    }
}

console.log('Starting advanced decoding pass...');
walkDir(dir);
console.log('Done.');
