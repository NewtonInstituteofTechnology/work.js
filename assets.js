// assets.js
export class Asset {
    constructor(id, name, category, department){
        this.id = id;
        this.name = name;
        this.category = category;
        this.department = department;
        this.status = 'available'; // available or issued
    }

    updateStatus(newStatus){
        this.status = newStatus;
    }

    updateDetails({name, category, department}){
        if(name) this.name = name;
        if(category) this.category = category;
        if(department) this.department = department;
    }
}

export let assets = []; // array to store all assets

export function registerAsset(asset){
    assets.push(asset);
}

export function listAssets(){
    return assets.map(a => ({
        id: a.id,
        name: a.name,
        category: a.category,
        department: a.department,
        status: a.status
    }));
}