const endpoint = "https://nyc.cloud.appwrite.io/v1";
const projectId = "13854041061";
const apiKey = "standard_b4b5479cfa6715c402ba28858602f7fa1c36faca0e1e9262308909c1821905c3db7029d5236f7d217d73b4f0b0b31d3e912e5a15c64f5323bfe65c12fd1bb70fe032a704fe07c1c2f046e1e1dd1791c0043358436a4eab7dca94c4ad0c3557d849fc070d891cfb3145e565e12188f98a719519f6bfcbe9663bdebbfb194b0caa";
const databaseId = "699c220e00012c539004";
const collectionId = "favorites_col";

async function testFetchSave() {
    const res = await fetch(`${endpoint}/databases/${databaseId}/collections/${collectionId}/documents`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-Appwrite-Project': projectId,
            'X-Appwrite-Key': apiKey
        },
        body: JSON.stringify({
            documentId: 'unique()',
            data: {
                movie_id: 12345,
                title: "Fetch Test",
                poster_url: "https://test.com/img.jpg",
                vote_average: 9.9,
                release_date: "2026-01-01"
            }
        })
    });
    const data = await res.json();
    console.log('Status:', res.status);
    console.log('Data:', JSON.stringify(data));
}
testFetchSave();
