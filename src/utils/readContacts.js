import { PATH_DB } from '../constants/contacts.js';
import fs from 'node:fs/promises';

export async function readContacts ()  {
    try {
        const data = await fs.readFile(PATH_DB, 'utf8');
        const contacts = JSON.parse(data);
        return contacts;
    } catch (err) {
        console.error('Error reading file', err);
        throw err;
    }
};


