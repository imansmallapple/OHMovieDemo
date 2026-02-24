const { Client, Databases, ID } = require('appwrite');

const client = new Client()
    .setEndpoint("https://nyc.cloud.appwrite.io/v1")
    .setProject("13854041061")
    .setKey("standard_b4b5479cfa6715c402ba28858602f7fa1c36faca0e1e9262308909c1821905c3db7029d5236f7d217d73b4f0b0b31d3e912e5a15c64f5323bfe65c12fd1bb70fe032a704fe07c1c2f046e1e1dd1791c0043358436a4eab7dca94c4ad0c3557d849fc070d891cfb3145e565e12188f98a719519f6bfcbe9663bdebbfb194b0caa");

const databases = new Databases(client);
const databaseId = "699c220e00012c539004";
const collectionId = "favorites_col";

async function testSave() {
    try {
        const res = await databases.createDocument(databaseId, collectionId, ID.unique(), {
            movie_id: 123,
            title: "Test Movie",
            poster_url: "https://test.com",
            vote_average: 8.5,
            release_date: "2024-01-01"
        });
        console.log('Save Success:', res.$id);
    } catch (e) {
        console.error('Save Failed:', e.message);
    }
}
testSave();
