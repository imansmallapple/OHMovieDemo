const endpoint = "https://nyc.cloud.appwrite.io/v1";
const projectId = "13854041061";
const apiKey = "standard_b4b5749cfa6715c402ba28858602f7fa1c36faca0e1e9262308909c1821905c3db7029d5236f7d217d73b4f0b0b31d3e912e5a15c64f5323bfe65c12fd1bb70fe032a704fe07c1c2f046e1e1dd1791c0043358436a4eab7dca94c4ad0c3557d849fc070d891cfb3145e565e12188f98a719519f6bfcbe9663bdebbfb194b0caa";
const databaseId = "699c220e00012c539004";
const collectionId = "699c223e001f05ff962d";

const headers = {
    'Content-Type': 'application/json',
    'X-Appwrite-Project': projectId,
    'X-Appwrite-Key': apiKey
};

async function init() {
    console.log('--- Appwrite Initialization Started ---');

    // 1. 创建 Collection
    try {
        console.log('Creating Collection...');
        await fetch(`${endpoint}/databases/${databaseId}/collections`, {
            method: 'POST',
            headers,
            body: JSON.stringify({
                collectionId: collectionId,
                name: "Movies",
                permissions: [
                    'read("any")',
                    'create("any")',
                    'update("any")',
                    'delete("any")'
                ]
            })
        });
        console.log('✅ Collection created.');
    } catch (e) { console.log('Collection might already exist, continuing...'); }

    // 2. 创建 Attributes (需要一点时间生效)
    const attributes = [
        { key: 'searchTerm', type: 'string', size: 255, required: true },
        { key: 'movie_id', type: 'integer', required: true },
        { key: 'title', type: 'string', size: 255, required: true },
        { key: 'count', type: 'integer', required: true, default: 1 },
        { key: 'poster_url', type: 'string', size: 500, required: true }
    ];

    for (const attr of attributes) {
        console.log(`Creating attribute: ${attr.key}...`);
        await fetch(`${endpoint}/databases/${databaseId}/collections/${collectionId}/attributes/${attr.type}`, {
            method: 'POST',
            headers,
            body: JSON.stringify(attr)
        });
    }

    console.log('--- Setup Complete! ---');
    console.log('Please wait 30 seconds for Appwrite to index the new attributes.');
}

init();
