const fs = require('fs');
const files = fs.readdirSync('.').filter(f => f.endsWith('.html') || f.endsWith('.js'));
for (let f of files) {
    let content = fs.readFileSync(f, 'utf8');
    let newContent = content
        .replace(/io\(['"]http:\/\/localhost:5000['"]\)/g, "io()")
        .replace(/io\('http:\/\/localhost:5000'/g, "io()") // For cases without closing paren
        .replace(/io\("http:\/\/localhost:5000", \{ reconnection: false, timeout: 5000 \}\)/g, 'io({ reconnection: false, timeout: 5000 })')
        .replace(/fetch\(['`]http:\/\/localhost:5000/g, match => match.replace('http://localhost:5000', ''));

    if (content !== newContent) {
        fs.writeFileSync(f, newContent);
        console.log('Updated ' + f);
    }
}
console.log("Done");
