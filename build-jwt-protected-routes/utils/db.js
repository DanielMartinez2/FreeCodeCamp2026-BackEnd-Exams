import path from 'path';
import fs, { readFileSync } from 'fs';
const DB_PATH = path.join(import.meta.dirname, "../data/users.json");

export function readUsers(){
    try {
        const data = readFileSync(DB_PATH, 'utf-8').trim();
        if(!data){
            return [];
        }else{
            return JSON.parse(data);
        }
    } catch (error) {
        console.error(error);
    }
}

export function writeUsers(users){
    try {
        const writing = fs.writeFileSync(DB_PATH, JSON.stringify(users,null,2))        
    } catch (error) {
        console.error(error);
    }
}

export function findByEmail(email){
    return readUsers().find((u)=> u.email === email) || null;
}

export function findById(id){
    return readUsers().find((u)=> u.id === id) || null;
}