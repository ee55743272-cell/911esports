const io = require("socket.io-client");
const socket = io("http://localhost:5000");

socket.on('connect', () => {
    console.log("Connected to server");
    socket.emit("fahoodi_message", { message: "مرحبا فهودي كيف حالك؟" });
});

socket.on('fahoodi_response', (data) => {
    process.stdout.write(data.word + (data.done ? " [START] " : " "));
});

socket.on("disconnect", () => {
    console.log("Disconnected");
});

setTimeout(() => {
    console.log("\nTimeout reached, no full response");
    process.exit(1);
}, 15000);
