// Renders `catalog` from data.js into the sheet.
const IMAGE_DIR = 'images';

document.getElementById('sheet').append(...catalog.map(createSection));

function createSection(section) {
    const sectionElement = element('div', 'section', createSectionHeader(section));

    if (section.freeItem) {
        sectionElement.append(createFreeItem(section.freeItem));
    }

    sectionElement.append(element('div', 'items', ...section.items.map(createItem)));

    return sectionElement;
}

function createSectionHeader({ page, installment }) {
    const { amount, months } = installment;

    return element('div', 'section-header',
        element('div', 'page-number', element('span', '', page), 'පිටුව'),
        element('div', 'price', `${amount} x ${months} = ${amount * months}/-`)
    );
}

function createFreeItem({ name, image }) {
    return element('div', 'free-item',
        element('div', 'free-item-label', 'FREE'),
        createImage('free-item-image', image, name),
        element('div', 'free-item-name', name)
    );
}

function createItem({ id, name }) {
    return element('div', 'item',
        element('div', 'item-id', id),
        createImage('item-image', `${id}.png`, name),
        element('div', 'item-name', name)
    );
}

function createImage(className, file, alt) {
    const image = element('img', className);

    image.src = `${IMAGE_DIR}/${file}`;
    image.alt = alt;

    return image;
}

function element(tagName, className, ...children) {
    const node = document.createElement(tagName);

    if (className) node.className = className;
    node.append(...children);

    return node;
}
