const endpoint = "https://nyc.cloud.appwrite.io/v1";
const projectId = "13854041061";
const apiKey = "standard_b4b5479cfa6715c402ba28858602f7fa1c36faca0e1e9262308909c1821905c3db7029d5236f7d217d73b4f0b0b31d3e912e5a15c64f5323bfe65c12fd1bb70fe032a704fe07c1c2f046e1e1dd1791c0043358436a4eab7dca94c4ad0c3557d849fc070d891cfb3145e565e12188f98a719519f6bfcbe9663bdebbfb194b0caa";
const databaseId = "699c220e00012c539004";
const collectionId = "movies_col";

const headers = {
    'X-Appwrite-Project': projectId,
    'X-Appwrite-Key': apiKey
};

async function checkAttributes() {
    console.log(`--- Checking Attributes for Collection: ${collectionId} ---`);
    try {
        const response = await fetch(`${endpoint}/databases/${databaseId}/collections/${collectionId}/attributes`, { headers });
        const data = await response.json();
        
        if (data.attributes) {
            console.log(`Found ${data.total} attributes:`);
            data.attributes.forEach(attr => {
                console.log(`- Key: ${attr.key}, Type: ${attr.type}, Status: ${attr.status}`);
            });
        } else {
            console.log('Error fetching attributes:', data.message);
        }
    } catch (e) {
        console.error('Check failed:', e.message);
    }
}

checkAttributes();
