const endpoint = "https://nyc.cloud.appwrite.io/v1";
const projectId = "13854041061";
const apiKey = "standard_b4b5479cfa6715c402ba28858602f7fa1c36faca0e1e9262308909c1821905c3db7029d5236f7d217d73b4f0b0b31d3e912e5a15c64f5323bfe65c12fd1bb70fe032a704fe07c1c2f046e1e1dd1791c0043358436a4eab7dca94c4ad0c3557d849fc070d891cfb3145e565e12188f98a719519f6bfcbe9663bdebbfb194b0caa";

const headers = {
    'X-Appwrite-Project': projectId,
    'X-Appwrite-Key': apiKey
};

async function fix() {
    console.log('--- RECOVERING EXISTING DATABASE ---');
    try {
        const dbRes = await fetch(`${endpoint}/databases`, { headers });
        const dbData = await dbRes.json();
        
        if (!dbData.databases || dbData.databases.length === 0) {
            console.log('No databases found at all.');
            return;
        }

        const db = dbData.databases[0];
        const dbId = db.$id;
        console.log(`Using Existing Database: ${db.name} (${dbId})`);

        // Now create collection in THIS database
        const colId = "movies_col";
        const colRes = await fetch(`${endpoint}/databases/${dbId}/collections`, {
            method: 'POST',
            headers: { ...headers, 'Content-Type': 'application/json' },
            body: JSON.stringify({
                collectionId: colId,
                name: "Movies",
                permissions: ['read("any")', 'create("any")', 'update("any")', 'delete("any")']
            })
        });
        const colData = await colRes.json();
        
        // Even if collection exists (409), we proceed to sync attributes
        console.log(colRes.status === 409 ? 'Collection already exists.' : 'Collection created.');

        const attributes = [
            { key: 'searchTerm', type: 'string', size: 255, required: true },
            { key: 'movie_id', type: 'integer', required: true },
            { key: 'title', type: 'string', size: 255, required: true },
            { key: 'count', type: 'integer', required: true, default: 1 },
            { key: 'poster_url', type: 'string', size: 500, required: true }
        ];

        for (const attr of attributes) {
            console.log(`Syncing attribute: ${attr.key}...`);
            await fetch(`${endpoint}/databases/${dbId}/collections/${colId}/attributes/${attr.type}`, {
                method: 'POST',
                headers: { ...headers, 'Content-Type': 'application/json' },
                body: JSON.stringify(attr)
            });
        }

        // Update config.ts
        const fs = require('fs');
        const configPath = 'app/config.ts';
        let content = fs.readFileSync(configPath, 'utf8');
        content = content.replace(/APPWRITE_DATABASE_ID: ".*"/, `APPWRITE_DATABASE_ID: "${dbId}"`);
        content = content.replace(/APPWRITE_COLLECTION_ID: ".*"/, `APPWRITE_COLLECTION_ID: "${colId}"`);
        content = content.replace(/APPWRITE_API_KEY: ".*"/, `APPWRITE_API_KEY: "${apiKey}"`);
        fs.writeFileSync(configPath, content);
        
        console.log('--- SUCCESS ---');
        console.log(`CONFIG UPDATED: DB=${dbId}, COL=${colId}`);
    } catch (e) {
        console.error('Fix failed:', e.message);
    }
}

fix();
