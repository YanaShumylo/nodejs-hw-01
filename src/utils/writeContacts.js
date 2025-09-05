import { PATH_DB } from '../constants/contacts.js';
import fs from 'node:fs/promises';

export const writeContacts = async (updatedContacts) => {
    try {
        const json = JSON.stringify(updatedContacts, null, 1);
        await fs.writeFile(PATH_DB, json, 'utf8');
        return true;
    } catch (err) {
        console.error('Error writing to file', err);
        throw err;
    }
};
