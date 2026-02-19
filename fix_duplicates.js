const fs = require('fs');
const path = 'd:/SPJ/TamilnaduHeritageMuseum/script.js';

try {
    const data = fs.readFileSync(path, 'utf8');
    const lines = data.split('\n');
    const newLines = [];

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const trimmed = line.trim();

        // Check for duplicate culturalEn
        if (trimmed.startsWith('culturalEn:')) {
            const nextLine = lines[i + 1];
            if (nextLine && nextLine.trim() === trimmed) {
                console.log(`Removing duplicate at line ${i + 1}`);
                continue; // Skip this line (keep the next one)
            }
        }
        newLines.push(line);
    }

    fs.writeFileSync(path, newLines.join('\n'));
    console.log('Duplicates removed.');
} catch (err) {
    console.error(err);
}
