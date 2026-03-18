// main.js
import promptSync from 'prompt-sync';
const prompt = promptSync();

import { Asset, assets, registerAsset, listAssets } from './assets.js';
import { User, users, registerUser, listUsers } from './users.js';
import { issueAsset, returnAsset, listRecords } from './records.js';

function mainMenu(){
    console.log('--- Newton Technical Institute Inventory ---');
    console.log('1. Register Asset');
    console.log('2. List Assets');
    console.log('3. Register User');
    console.log('4. List Users');
    console.log('5. Issue Asset');
    console.log('6. Return Asset');
    console.log('7. View Records');
    console.log('0. Exit');

    const choice = prompt('Enter option: ');
    return choice;
}

let running = true;
while(running){
    const choice = mainMenu();

    switch(choice){
        case '1':
            const assetId = prompt('Asset ID: ');
            const assetName = prompt('Asset Name: ');
            const category = prompt('Category: ');
            const dept = prompt('Department: ');
            registerAsset(new Asset(assetId, assetName, category, dept));
            console.log('Asset registered successfully\n');
            break;

        case '2':
            console.table(listAssets());
            break;

        case '3':
            const userId = prompt('User ID: ');
            const userName = prompt('User Name: ');
            const role = prompt('Role: ');
            registerUser(new User(userId, userName, role));
            console.log('User registered successfully\n');
            break;

        case '4':
            console.table(listUsers());
            break;

        case '5':
            const issueAssetId = prompt('Asset ID to issue: ');
            const issueUserId = prompt('User ID: ');
            console.log(issueAsset(issueAssetId, issueUserId));
            break;

        case '6':
            const returnId = prompt('Asset ID to return: ');
            console.log(returnAsset(returnId));
            break;

        case '7':
            console.table(listRecords());
            break;

        case '0':
            running = false;
            console.log('Exiting...');
            break;

        default:
            console.log('Invalid choice');
    }
}