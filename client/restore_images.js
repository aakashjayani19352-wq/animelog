const fs = require('fs');
const axios = require('axios');
const path = require('path');

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function getJikanImage(type, query) {
    try {
        let url = `https://api.jikan.moe/v4/${type}?q=${encodeURIComponent(query)}&limit=1`;
        let res = await axios.get(url);
        if (res.data && res.data.data && res.data.data.length > 0) {
            return res.data.data[0].images.jpg.large_image_url || res.data.data[0].images.jpg.image_url;
        }
    } catch (e) {
        console.log(`Failed Jikan for ${query}`);
    }
    return null;
}

const cache = {};
async function getCachedImage(type, query) {
    if (cache[query]) return cache[query];
    let img = await getJikanImage(type, query);
    if (img) cache[query] = img;
    await sleep(400); // Jikan rate limit: 3 requests per second
    return img;
}

async function fixShop(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let lines = content.split('\n');
    let dirty = false;
    
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (line.includes('image: ') && line.includes('Anime_eye.svg')) {
            let nameMatch = line.match(/name:\s*["']([^"']+)["']/);
            let seriesMatch = line.match(/series:\s*["']([^"']+)["']/);
            let catMatch = line.match(/category:\s*["']([^"']+)["']/);
            
            if (nameMatch) {
                let name = nameMatch[1];
                let series = seriesMatch ? seriesMatch[1] : name;
                let cat = catMatch ? catMatch[1] : '';
                
                let query = series;
                let type = 'anime';
                if (cat === 'Manga') type = 'manga';
                
                // For character specific products
                if (name.includes('Levi')) query = 'Levi';
                if (name.includes('Nezuko')) query = 'Nezuko Kamado';
                if (name.includes('Gojo')) query = 'Satoru Gojo';
                if (name.includes('Tanjiro')) query = 'Tanjiro Kamado';
                if (name.includes('Luffy')) query = 'Monkey D. Luffy';
                if (name.includes('Naruto')) query = 'Naruto Uzumaki';
                
                let img = null;
                if (query !== series) {
                    img = await getCachedImage('characters', query);
                }
                if (!img) {
                    img = await getCachedImage(type, series);
                }
                
                if (img) {
                    lines[i] = lines[i].replace(/image:\s*['"][^'"]+['"]/, `image: '${img}'`);
                    dirty = true;
                    console.log(`Fixed Shop item ${name} -> ${img}`);
                }
            }
        }
    }
    
    if (dirty) fs.writeFileSync(filePath, lines.join('\n'));
}

async function fixAnimeData(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let lines = content.split('\n');
    let dirty = false;
    let currentAnime = '';
    
    for (let i = 0; i < lines.length; i++) {
        let nameMatch = lines[i].match(/name:\s*["']([^"']+)["']/);
        if (nameMatch) currentAnime = nameMatch[1];
        
        const keys = ['cover', 'banner', 'img', 'imageUrl'];
        for (let key of keys) {
            if (lines[i].includes(`${key}:`) && (lines[i].includes('alphacoders.com') || lines[i].includes('Anime_eye.svg'))) {
                let img = await getCachedImage('anime', currentAnime);
                if (img) {
                    lines[i] = lines[i].replace(new RegExp(`${key}:\\s*['"][^'"]+['"]`), `${key}: '${img}'`);
                    dirty = true;
                    console.log(`Fixed animeData ${key} for ${currentAnime} -> ${img}`);
                }
            }
        }
        
        // For array elements in screenshots
        if (lines[i].includes("'https://images") || lines[i].includes('Anime_eye.svg')) {
             let oldImgMatch = lines[i].match(/['"](https:\/\/[^'"]+)['"]/);
             if (oldImgMatch && (oldImgMatch[1].includes('alphacoders') || oldImgMatch[1].includes('Anime_eye'))) {
                 let img = await getCachedImage('anime', currentAnime);
                 if (img) {
                     lines[i] = lines[i].replace(oldImgMatch[1], img);
                     dirty = true;
                     console.log(`Fixed animeData screenshot for ${currentAnime} -> ${img}`);
                 }
             }
        }
    }
    
    if (dirty) fs.writeFileSync(filePath, lines.join('\n'));
}

async function fixManga(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let lines = content.split('\n');
    let dirty = false;
    
    for (let i = 0; i < lines.length; i++) {
        if (lines[i].includes('imageUrl:') && (lines[i].includes('alphacoders.com') || lines[i].includes('Anime_eye.svg'))) {
            let titleMatch = null;
            // look backwards for title
            for (let j = i; j >= Math.max(0, i-5); j--) {
                titleMatch = lines[j].match(/title:\s*["']([^"']+)["']/);
                if (titleMatch) break;
            }
            if (titleMatch) {
                let title = titleMatch[1];
                let search = title.split('–')[0].split('-')[0].trim(); // Extract main title
                let img = await getCachedImage('manga', search);
                if (img) {
                    lines[i] = lines[i].replace(/imageUrl:\s*['"][^'"]+['"]/, `imageUrl: '${img}'`);
                    dirty = true;
                    console.log(`Fixed Manga item ${title} -> ${img}`);
                }
            }
        }
    }
    if (dirty) fs.writeFileSync(filePath, lines.join('\n'));
}

async function main() {
    console.log("Fixing Shop...");
    if (fs.existsSync('src/pages/Shop.jsx')) await fixShop('src/pages/Shop.jsx');
    
    console.log("Fixing AnimeData...");
    if (fs.existsSync('src/data/animeData.js')) await fixAnimeData('src/data/animeData.js');
    if (fs.existsSync('src/pages/Home.jsx')) await fixAnimeData('src/pages/Home.jsx'); // Home has similar structure or is fixed by animeData
    
    console.log("Fixing Manga...");
    if (fs.existsSync('src/pages/Manga.jsx')) await fixManga('src/pages/Manga.jsx');
    
    console.log("Done!");
}

main();
