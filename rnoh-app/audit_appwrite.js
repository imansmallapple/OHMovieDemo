const endpoint = "https://nyc.cloud.appwrite.io/v1";
const projectId = "13854041061";
const apiKey = "standard_b4b5749cfa6715c402ba28858602f7fa1c36faca0e1e9262308909c1821905c3db7029d5236f7d217d73b4f0b0b31d3e912e5a15c64f5323bfe65c12fd1bb70fe032a704fe07c1c2f046e1e1dd1791c0043358436a4eab7dca94c4ad0c3557d849fc070d891cfb3145e565e12188f98a719519f6bfcbe9663bdebbfb194b0caa";

const headers = {
    'X-Appwrite-Project': projectId,
    'X-Appwrite-Key': apiKey
};

async function check() {
    console.log('--- Appwrite Deep Audit ---');
    
    // 1. List Databases
    try {
        const dbRes = await fetch(`${endpoint}/databases`, { headers });
        const dbs = await dbRes.json();
        console.log('Available Databases:', dbs.databases?.map(d => `${d.name} (${d.$id})`));
        
        const targetDbId = "699c220e00012c539004";
        const dbExists = dbs.databases?.find(d => d.$id === targetDbId);
        
        if (!dbExists) {
            console.error(`❌ Database ${targetDbId} NOT FOUND!`);
            return;
        }

        // 2. List Collections in that Database
        const colRes = await fetch(`${endpoint}/databases/${targetDbId}/collections`, { headers });
        const cols = await colRes.json();
        console.log(`Available Collections in ${targetDbId}:`, cols.collections?.map(c => `${c.name} (${c.$id})`));
        
        const targetColId = "699c223e001f05ff962d";
        const col = cols.collections?.find(c => c.$id === targetColId);
        
        if (!col) {
            console.error(`❌ Collection ${targetColId} NOT FOUND!`);
        } else {
            console.log(`✅ Collection ${targetColId} found!`);
            console.log(`Permissions:`, JSON.stringify(col.$permissions));
        }
    } catch (e) {
        console.error('Audit failed:', e.message);
    }
}

check();
