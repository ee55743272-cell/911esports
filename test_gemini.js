const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'AIzaSyDNWYv7fvPLdeSoXsK8a2iUdI927IOgrmI';
async function run() {
    try {
        console.log("Fetching...");
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
            method: 'POST', headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ contents: [{parts: [{text: "مرحبا"}]}] })
        });
        const data = await res.json();
        console.log(data);
    } catch(e) {
        console.error("Error:", e);
    }
}
run();
