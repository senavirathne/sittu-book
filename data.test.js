// Checks data.js. Run with: node --test
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const source = fs.readFileSync(path.join(__dirname, 'data.js'), 'utf8');
const catalog = new Function(`${source}\nreturn catalog;`)();
const items = catalog.flatMap(section => section.items);

test('every referenced image exists', () => {
    const images = [
        ...items.map(item => `${item.id}.png`),
        ...catalog.filter(section => section.freeItem).map(section => section.freeItem.image)
    ];

    const missing = images.filter(image => !fs.existsSync(path.join(__dirname, 'images', image)));

    assert.deepEqual(missing, []);
});

test('item ids are unique', () => {
    const ids = items.map(item => item.id);
    const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);

    assert.deepEqual(duplicates, []);
});
