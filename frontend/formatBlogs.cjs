const fs = require('fs');
const path = require('path');

const srcDir = 'D:/work/NBT/all blogs of project';
const destFile = './src/data/blogContents.json';

const files = fs.readdirSync(srcDir);
const blogData = {};

files.forEach(file => {
  if (file.endsWith('.txt')) {
    let content = fs.readFileSync(path.join(srcDir, file), 'utf-8');
    
    // Fix missing spaces between ALL CAPS HEADINGS and normal sentences
    // e.g. DIVIDEDHumanity -> DIVIDED\n\nHumanity
    content = content.replace(/([A-Z]{2,}[A-Z\s\-:]*[A-Z])([A-Z][a-z])/g, '$1\n\n$2');
    
    // Replace 2 or more spaces with double newline for paragraphs
    content = content.replace(/ {2,}/g, '\n\n');
    
    // Replace single newlines with spaces to prevent weird breaks inside sentences (if any),
    // but the text files seem to use spaces mostly, let's just stick to what we have.
    
    const key = file.replace('.txt', '');
    blogData[key] = content.trim();
  }
});

fs.writeFileSync(destFile, JSON.stringify(blogData, null, 2));
console.log('Successfully formatted and generated blogContents.json');
