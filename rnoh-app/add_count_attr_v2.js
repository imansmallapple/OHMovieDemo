const endpoint = "https://nyc.cloud.appwrite.io/v1";
const projectId = "13854041061";
const apiKey = "standard_b4b5479cfa6715c402ba28858602f7fa1c36faca0e1e9262308909c1821905c3db7029d5236f7d217d73b4f0b0b31d3e912e5a15c64f5323bfe65c12fd1bb70fe032a704fe07c1c2f046e1e1dd1791c0043358436a4eab7dca94c4ad0c3557d849fc070d891cfb3145e565e12188f98a719519f6bfcbe9663bdebbfb194b0caa";
const databaseId = "699c220e00012c539004";
const collectionId = "movies_col";

const headers = {
    'Content-Type': 'application/json',
    'X-Appwrite-Project': projectId,
    'X-Appwrite-Key': apiKey
};

async function addMissingAttribute() {
    console.log('--- Retrying Add Count Attribute ---');
    try {
        // Try creating without 'required' if default is present
        const attrRes = await fetch(`${endpoint}/databases/${databaseId}/collections/${collectionId}/attributes/integer`, {
            method: 'POST',
            headers,
            body: JSON.stringify({
                key: 'count',
                required: false,
                default: 1
            })
        });
        const attrData = await attrRes.json();
        console.log('Attribute creation result:', JSON.stringify(attrData));

        console.log('Waiting 10 seconds for attribute to propagate...');
        await new Promise(r => setTimeout(r, 10000));

        // 2. Add Index for 'count'
        console.log('Creating index for count...');
        const indexRes = await fetch(`${endpoint}/databases/${databaseId}/collections/${collectionId}/indexes`, {
            method: 'POST',
            headers,
            body: JSON.stringify({
                key: 'index_count',
                type: 'key',
                attributes: ['count'],
                orders: ['DESC']
            })
        });
        const indexData = await indexRes.json();
        console.log('Index creation result:', JSON.stringify(indexData));

    } catch (e) {
        console.error('Failed:', e.message);
    }
}

addMissingAttribute();
