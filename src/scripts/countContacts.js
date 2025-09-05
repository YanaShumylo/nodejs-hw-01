import { readContacts } from '../utils/readContacts.js';

export const countContacts = async () => {
    try {
        const contacts = await readContacts();
        return contacts.length;
    } catch (error) {
        console.error('Error reading contacts', error.message);
        return 0;
    }
};

// зчитуємо контакти, що в нас вже існують
// повертаємо кількість контактів

console.log(await countContacts());
