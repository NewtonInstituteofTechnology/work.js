// users.js
export class User {
    constructor(id, name, role){
        this.id = id;
        this.name = name;
        this.role = role; // student, lecturer, technician, admin
    }
}

export let users = [];

export function registerUser(user){
    users.push(user);
}

export function listUsers(){
    return users.map(u => ({
        id: u.id,
        name: u.name,
        role: u.role
    }));
}