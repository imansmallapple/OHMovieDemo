const endpoint = "https://nyc.cloud.appwrite.io/v1";
const projectId = "13854041061";
const apiKey = "standard_b4b5749cfa6715c402ba28858602f7fa1c36faca0e1e9262308909c1821905c3db7029d5236f7d217d73b4f0b0b31d3e912e5a15c64f5323bfe65c12fd1bb70fe032a704fe07c1c2f046e1e1dd1791c0043358436a4eab7dca94c4ad0c3557d849fc070d891cfb3145e565e12188f98a719519f6bfcbe9663bdebbfb194b0caa";

const headers = {
    'Content-Type': 'application/json',
    'X-Appwrite-Project': projectId,
    'X-Appwrite-Key': apiKey
};

async function rebuild() {
    console.log('--- REBUILDING APPWRITE BACKEND ---');

    // 1. 创建新 Database
    const dbId = "movie_db_" + Math.random().toString(36).substring(7);
    console.log(`Creating Database: ${dbId}`);
    await fetch(`${endpoint}/databases`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ databaseId: dbId, name: "MoviesDB" })
    });

    // 2. 创建新 Collection
    const colId = "movies_col";
    console.log(`Creating Collection: ${colId}`);
    await fetch(`${endpoint}/databases/${dbId}/collections`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
            collectionId: colId,
            name: "Movies",
            permissions: ['read("any")', 'create("any")', 'update("any")', 'delete("any")']
        })
    });

    // 3. 创建 Attributes
    const attributes = [
        { key: 'searchTerm', type: 'string', size: 255, required: true },
        { key: 'movie_id', type: 'integer', required: true },
        { key: 'title', type: 'string', size: 255, required: true },
        { key: 'count', type: 'integer', required: true, default: 1 },
        { key: 'poster_url', type: 'string', size: 500, required: true }
    ];

    for (const attr of attributes) {
        console.log(`Creating attribute: ${attr.key}...`);
        await fetch(`${endpoint}/databases/${dbId}/collections/${colId}/attributes/${attr.type}`, {
            method: 'POST',
            headers,
            body: JSON.stringify(attr)
        });
    }

    console.log('--- DONE ---');
    console.log(`NEW DATABASE_ID: ${dbId}`);
    console.log(`NEW COLLECTION_ID: ${colId}`);
    
    return { dbId, colId };
}

rebuild().then(ids => {
    // 自动更新 config.ts
    const fs = require('fs');
    const configPath = 'app/config.ts';
    let content = fs.readFileSync(configPath, 'utf8');
    content = content.replace(/APPWRITE_DATABASE_ID: ".*"/, `APPWRITE_DATABASE_ID: "${ids.dbId}"`);
    content = content.replace(/APPWRITE_COLLECTION_ID: ".*"/, `APPWRITE_COLLECTION_ID: "${ids.colId}"`);
    fs.writeFileSync(configPath, content);
    console.log('✅ app/config.ts has been updated with new IDs.');
});
