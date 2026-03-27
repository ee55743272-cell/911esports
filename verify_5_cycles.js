const { io } = require("socket.io-client");
const http = require("http");

async function runTestCycles() {
    console.log("=== INITIATING 5-CYCLE NEURAL LINK STRESS TEST ===");
    let errors = 0;
    
    for (let cycle = 1; cycle <= 5; cycle++) {
        console.log(`\n--- CYCLE ${cycle} START ---`);
        await new Promise((resolve) => {
            const socket = io({ reconnection: false, timeout: 5000 });
            let eventsReceived = 0;
            const requiredEvents = 2; // store_init, tournament_init
            
            socket.on("connect", () => {
                console.log(`[Cycle ${cycle}] Socket Connected: ${socket.id}`);
                
                // Test event emission
                socket.emit("simulate_sale");
                socket.emit("simulate_win");
                socket.emit("ceo_chat_message", "اختبار ضغط النظام دورة رقم " + cycle);
            });

            socket.on("store_init", (data) => {
                if (data && data.length > 0) eventsReceived++;
            });

            socket.on("tournament_init", (data) => {
                if (data && data.teamName === '911 Esports') eventsReceived++;
            });

            socket.on("ai_chat_message", (payload) => {
                // Ignore chat messages for the timeout, just log one
                if(payload.agent === 'عبدالله') {
                    // console.log(`[Cycle ${cycle}] Agent Abdullah responded.`);
                }
            });

            socket.on("connect_error", (err) => {
                console.error(`[Cycle ${cycle}] CONNECTION ERROR:`, err.message);
                errors++;
                socket.close();
                resolve();
            });

            // Wait 2 seconds for cycle to complete and process events
            setTimeout(() => {
                if (eventsReceived >= requiredEvents) {
                    console.log(`[Cycle ${cycle}] SUCCESS - Core sync events received (${eventsReceived}/${requiredEvents})`);
                } else {
                    console.error(`[Cycle ${cycle}] FAILED - Missing sync events (${eventsReceived}/${requiredEvents})`);
                    errors++;
                }
                socket.close();
                resolve();
            }, 3000); // 3 seconds per cycle to allow AI timeouts to fire slightly
        });
    }

    console.log("\n=== TEST COMPLETED ===");
    console.log(`Total Errors Detected: ${errors}`);
    if (errors === 0) {
        console.log("STATUS: FLAWLESS (GLOBAL STANDARD COMPLIANT)");
        process.exit(0);
    } else {
        console.log("STATUS: CANCEROUS CODE DETECTED");
        process.exit(1);
    }
}

runTestCycles();
