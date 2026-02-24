const endpoint = "https://nyc.cloud.appwrite.io/v1";
const projectId = "13854041061";
const apiKey = "standard_b4b5479cfa6715c402ba28858602f7fa1c36faca0e1e9262308909c1821905c3db7029d5236f7d217d73b4f0b0b31d3e912e5a15c64f5323bfe65c12fd1bb70fe032a704fe07c1c2f046e1e1dd1791c0043358436a4eab7dca94c4ad0c3557d849fc070d891cfb3145e565e12188f98a719519f6bfcbe9663bdebbfb194b0caa";
const databaseId = "699c220e00012c539004";
const collectionId = "favorites_col";

const headers = {
    'Content-Type': 'application/json',
    'X-Appwrite-Project': projectId,
    'X-Appwrite-Key': apiKey
};

async function createFavorites() {
    console.log('--- Creating Favorites Collection ---');
    try {
        await fetch(`${endpoint}/databases/${databaseId}/collections`, {
            method: 'POST',
            headers,
            body: JSON.stringify({
                collectionId: collectionId,
                name: "Favorites",
                permissions: ['read("any")', 'create("any")', 'update("any")', 'delete("any")']
            })
        });
        
        const attributes = [
            { key: 'movie_id', type: 'integer', required: true },
            { key: 'title', type: 'string', size: 255, required: true },
            { key: 'poster_url', type: 'string', size: 500, required: true },
            { key: 'vote_average', type: 'double', required: true },
            { key: 'release_date', type: 'string', size: 50, required: true }
        ];

        for (const attr of attributes) {
            console.log(`Creating ${attr.key}...`);
            await fetch(`${endpoint}/databases/${databaseId}/collections/${collectionId}/attributes/${attr.type === 'double' ? 'float' : attr.type}`, {
                method: 'POST',
                headers,
                body: JSON.stringify(attr)
            });
        }
        console.log('--- Favorites Collection Ready! ---');
    } catch (e) {
        console.error(e.message);
    }
}

createFavorites();
