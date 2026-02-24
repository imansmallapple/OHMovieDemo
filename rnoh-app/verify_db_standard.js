const endpoint = "https://cloud.appwrite.io/v1"; // Try standard endpoint
const projectId = "13854041061";
const apiKey = "standard_b4b5749cfa6715c402ba28858602f7fa1c36faca0e1e9262308909c1821905c3db7029d5236f7d217d73b4f0b0b31d3e912e5a15c64f5323bfe65c12fd1bb70fe032a704fe07c1c2f046e1e1dd1791c0043358436a4eab7dca94c4ad0c3557d849fc070d891cfb3145e565e12188f98a719519f6bfcbe9663bdebbfb194b0caa";

const headers = {
    'X-Appwrite-Project': projectId,
    'X-Appwrite-Key': apiKey
};

async function check() {
    console.log('--- Verifying Database on Standard Endpoint ---');
    try {
        const response = await fetch(`${endpoint}/databases`, { headers });
        const data = await response.json();
        console.log('Total Databases:', data.total);
        if (data.databases) {
            data.databases.forEach(db => {
                console.log(`- Database Name: ${db.name}, ID: ${db.$id}`);
            });
        } else {
            console.log('No databases found or error:', data.message);
        }
    } catch (e) {
        console.error('Error checking databases:', e.message);
    }
}

check();
