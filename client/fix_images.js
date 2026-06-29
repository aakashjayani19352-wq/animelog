const fs = require('fs');
const axios = require('axios');
const path = require('path');

async function getDuckDuckGoImg(query) {
    try {
        const res = await axios.get(`https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`);
        const match = res.data.match(/src="(\/\/external-content\.duckduckgo\.com\/iu[^"]+)"/);
        if (match) {
            return `https:${match[1]}`.replace(/&amp;/g, '&');
        }
    } catch(e) {}
    return "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Anime_eye.svg/1024px-Anime_eye.svg.png"; // Fallback to anime eye image
}

async function processFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let dirty = false;

    let lines = content.split('\n');
    for (let i = 0; i < lines.length; i++) {
        let lineStr = lines[i];
        
        // For array data in animeData.js (has title or name, and cover/banner/screenshots/imageUrl)
        const keys = ['cover', 'banner', 'img', 'imageUrl'];
        for (let key of keys) {
            if (lineStr.includes(`${key}:`) && lineStr.includes('alphacoders.com')) {
                 let nameMatch = lineStr.match(/name:\s*["']([^"']+)["']/);
                 let titleMatch = lineStr.match(/title:\s*["']([^"']+)["']/);
                 let query = "anime wallpaper";
                 if (nameMatch) query = nameMatch[1] + " anime wallpaper";
                 else if (titleMatch) query = titleMatch[1] + " anime wallpaper";
                 
                 let oldImgMatch = lineStr.match(new RegExp(`${key}:\\s*['"]([^'"]+)['"]`));
                 if (oldImgMatch) {
                     let url = await getDuckDuckGoImg(query);
                     lines[i] = lines[i].replace(oldImgMatch[1], url);
                     lineStr = lines[i]; // Update lineStr
                     dirty = true;
                     console.log(`Replaced ${key} in ${filePath}`);
                     await new Promise(r => setTimeout(r, 600));
                 }
            }
        }
        
        // For screenshots array in animeData.js
        if (lineStr.includes("'https://images") && lineStr.includes("alphacoders.com")) {
             let oldImgMatch = lineStr.match(/['"](https:\/\/[^'"]*alphacoders\.com[^'"]*)['"]/);
             if (oldImgMatch) {
                 let url = await getDuckDuckGoImg("beautiful anime wallpaper aesthetic");
                 lines[i] = lines[i].replace(oldImgMatch[1], url);
                 lineStr = lines[i]; // Update lineStr
                 dirty = true;
                 console.log(`Replaced array image in ${filePath}`);
                 await new Promise(r => setTimeout(r, 600));
             }
        }
    }

    if (dirty) {
        fs.writeFileSync(filePath, lines.join('\n'));
        console.log(`Saved ${filePath}`);
    }
}

async function main() {
    console.log("Starting script...");
    const file = 'src/data/animeData.js';
    let fullPath = path.join(__dirname, file);
    if (fs.existsSync(fullPath)) {
         await processFile(fullPath);
    }
    console.log("Done!");
}

main();
