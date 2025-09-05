import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';
import { createFakeContact } from '../utils/createFakeContact.js';

export const addOneContact = async () => {
    try {
        const contacts = await readContacts();
        const newContact = createFakeContact();
        contacts.push(newContact);
        await writeContacts(contacts);
} catch (error) {
        console.error('Error adding contact', error.message);
    }
};

// зчитуємо контакти, що в нас вже існують
// генеруємо один новий контакт
// додаємо цей контакт до масиву
// записуємо оновлений масив у файл

addOneContact();
