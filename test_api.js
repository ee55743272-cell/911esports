const fetch = require('node-fetch'); // Assuming node-fetch is installed, or use built-in fetch in Node 18+

async function testAPI() {
    const response = await fetch('http://localhost:3000/api/fahoodi', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message: 'مرحبا فهودي' })
    });

    const data = await response.json();
    console.log(data);
}

testAPI();