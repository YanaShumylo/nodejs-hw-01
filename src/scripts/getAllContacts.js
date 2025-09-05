import { readContacts } from '../utils/readContacts.js';

export const getAllContacts = async () => {
try {
    const contacts = await readContacts();
    return contacts;
} catch (error) {
    console.error('Error reading the contacts array', error.message);
    return [];
    }
};

// зчитуємо контакти, що в нас вже існують
// повертаємо масив контактів

console.log(await getAllContacts());
