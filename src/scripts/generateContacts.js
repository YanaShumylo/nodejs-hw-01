import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';
import { createFakeContact } from '../utils/createFakeContact.js';

export const generateContacts = async (number) => {
    try {
        const existingContacts = await readContacts();
        const newContacts = Array.from({ length: number }, () => createFakeContact());
        const updatedContacts = [...existingContacts, ...newContacts];
        await writeContacts(updatedContacts);
    } catch (error) {
        console.error('Error generating contacts', error.message);
    }
};

// зчитуємо контакти, що в нас вже існують
// генеруємо нові контакти
// об'єднуємо старі та нові контакти
// записуємо оновлений масив контактів

generateContacts(5);