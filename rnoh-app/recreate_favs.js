const endpoint = "https://nyc.cloud.appwrite.io/v1";
const projectId = "13854041061";
const apiKey = "standard_b4b5479cfa6715c402ba28858602f7fa1c36faca0e1e9262308909c1821905c3db7029d5236f7d217d73b4f0b0b31d3e912e5a15c64f5323bfe65c12fd1bb70fe032a704fe07c1c2f046e1e1dd1791c0043358436a4eab7dca94c4ad0c3557d849fc070d891cfb3145e565e12188f98a719519f6bfcbe9663bdebbfb194b0caa";
const databaseId = "699c220e00012c539004";
const oldColId = "favorites_col";
const newColId = "favs_new";

const headers = {
    'Content-Type': 'application/json',
    'X-Appwrite-Project': projectId,
    'X-Appwrite-Key': apiKey
};

async function recreate() {
    console.log('--- RECREATING FAVORITES ---');
    
    // 1. Delete old
    await fetch(`${endpoint}/databases/${databaseId}/collections/${oldColId}`, { method: 'DELETE', headers });
    console.log('Deleted old collection.');

    // 2. Create new
    await fetch(`${endpoint}/databases/${databaseId}/collections`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
            collectionId: newColId,
            name: "MyFavorites",
            permissions: ['read("any")', 'create("any")', 'update("any")', 'delete("any")']
        })
    });
    console.log('Created new collection.');

    // 3. Add Attributes (ALL LOWERCASE, NO UNDERSCORE IF POSSIBLE)
    const attributes = [
        { key: 'movieid', type: 'integer', required: true },
        { key: 'title', type: 'string', size: 255, required: true },
        { key: 'poster', type: 'string', size: 500, required: true },
        { key: 'rating', type: 'float', required: true },
        { key: 'date', type: 'string', size: 50, required: true }
    ];

    for (const attr of attributes) {
        console.log(`Adding ${attr.key}...`);
        await fetch(`${endpoint}/databases/${databaseId}/collections/${newColId}/attributes/${attr.type === 'float' ? 'float' : (attr.type === 'integer' ? 'integer' : 'string')}`, {
            method: 'POST',
            headers,
            body: JSON.stringify(attr)
        });
    }

    console.log('Waiting 20s for indexing...');
    await new Promise(r => setTimeout(r, 20000));

    // 4. Test Save
    console.log('Testing Save...');
    const res = await fetch(`${endpoint}/databases/${databaseId}/collections/${newColId}/documents`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
            documentId: 'unique()',
            data: {
                movieid: 999,
                title: "Test",
                poster: "https://test.com",
                rating: 5.5,
                date: "2024"
            }
        })
    });
    const data = await res.json();
    console.log('Test Result:', res.status, data.message || 'SUCCESS');
}

recreate();
