import { writeContacts } from '../utils/writeContacts.js';

export const removeAllContacts = async () => {
    try {
        await writeContacts([]);
    }catch (error) {
        console.error('Error deleting all contacts', error.message);
    }
};

// перезаписуємо на новий масив пустий масив (без контактів)

removeAllContacts();
