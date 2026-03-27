const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'AIzaSyDNWYv7fvPLdeSoXsK8a2iUdI927IOgrmI';
async function run() {
    try {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${GEMINI_API_KEY}`);
        const data = await res.json();
        console.log("Models:", data.models ? data.models.map(m => m.name).join(', ') : data);
    } catch(e) {
        console.error("Error:", e);
    }
}
run();
