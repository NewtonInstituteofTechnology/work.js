// records.js
import { assets } from './assets.js';
import { users } from './users.js';

export class Record {
    constructor(assetId, userId){
        this.assetId = assetId;
        this.userId = userId;
        this.issuedAt = new Date();
        this.returnedAt = null;
    }

    markReturned(){
        this.returnedAt = new Date();
    }
}

export let records = [];

export function issueAsset(assetId, userId){
    // check asset availability
    const asset = assets.find(a => a.id === assetId);
    if(!asset){
        return 'Asset not found';
    }
    if(asset.status === 'issued'){
        return 'Asset already issued';
    }

    // issue asset
    asset.updateStatus('issued');
    const record = new Record(assetId, userId);
    records.push(record);
    return 'Asset issued successfully';
}

export function returnAsset(assetId){
    const asset = assets.find(a => a.id === assetId);
    if(!asset) return 'Asset not found';
    if(asset.status === 'available') return 'Asset is not issued';

    asset.updateStatus('available');

    // find record
    const record = records.find(r => r.assetId === assetId && !r.returnedAt);
    if(record) record.markReturned();

    return 'Asset returned successfully';
}

export function listRecords(){
    return records.map(r => ({
        assetId: r.assetId,
        userId: r.userId,
        issuedAt: r.issuedAt,
        returnedAt: r.returnedAt
    }));
}