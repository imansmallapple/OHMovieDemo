const endpoint = "https://nyc.cloud.appwrite.io/v1";
const projectId = "13854041061";
const apiKey = "standard_b4b5479cfa6715c402ba28858602f7fa1c36faca0e1e9262308909c1821905c3db7029d5236f7d217d73b4f0b0b31d3e912e5a15c64f5323bfe65c12fd1bb70fe032a704fe07c1c2f046e1e1dd1791c0043358436a4eab7dca94c4ad0c3557d849fc070d891cfb3145e565e12188f98a719519f6bfcbe9663bdebbfb194b0caa";
const databaseId = "699c220e00012c539004";
const collectionId = "favs_new";

const headers = {
    'X-Appwrite-Project': projectId,
    'X-Appwrite-Key': apiKey
};

async function cleanup() {
    console.log('--- Searching for ALL Test Data ---');
    try {
        // 1. Search by movieid 999
        const res1 = await fetch(`${endpoint}/databases/${databaseId}/collections/${collectionId}/documents?queries[]=equal("movieid", 999)`, { headers });
        const data1 = await res1.json();
        
        // 2. Search by title "Test"
        const res2 = await fetch(`${endpoint}/databases/${databaseId}/collections/${collectionId}/documents?queries[]=equal("title", "Test")`, { headers });
        const data2 = await res2.json();

        const allDocs = [...(data1.documents || []), ...(data2.documents || [])];
        
        if (allDocs.length === 0) {
            console.log('No test movies found.');
            return;
        }

        console.log(`Found ${allDocs.length} documents to delete.`);

        for (const doc of allDocs) {
            console.log(`Deleting doc: ${doc.$id} (Title: ${doc.title})`);
            await fetch(`${endpoint}/databases/${databaseId}/collections/${collectionId}/documents/${doc.$id}`, { 
                method: 'DELETE', 
                headers 
            });
        }
        
        console.log('✅ All test entries have been purged from Appwrite.');
    } catch (e) {
        console.error('Cleanup error:', e.message);
    }
}

cleanup();
