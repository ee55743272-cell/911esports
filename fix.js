const fs = require("fs");
const files = fs.readdirSync(".").filter(f => f.endsWith(".html"));
const map = {};
files.forEach(f => {
    let lines = fs.readFileSync(f, "utf8").split("\n");
    for(let i=0; i<lines.length; i++){
        if(lines[i].includes("Ø") || lines[i].includes("Ù")){
            if(!map[lines[i].trim()]){
                map[lines[i].trim()] = { count: 1, files: new Set([f]) };
            } else {
                map[lines[i].trim()].count++;
                map[lines[i].trim()].files.add(f);
            }
        }
    }
});
for(let k in map){
    console.log(k);
}
