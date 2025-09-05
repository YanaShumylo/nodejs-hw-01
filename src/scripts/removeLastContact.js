import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

export const removeLastContact = async () => {
    try {
        const contacts = await readContacts();
        if (contacts.length === 0) {
            return;
        }
            contacts.pop();
            await writeContacts(contacts);
    } catch (error) {
        console.error('Error deleting the last contact', error.message);
    }
 };

// зчитуємо контакти, що в нас вже існують
// перевіряємо чи не пустий масив
// видаляємо останній контакт
// перезаписуємо новий масив без останнього контакту

await removeLastContact();
