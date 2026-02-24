const { Client, Databases } = require('appwrite');

const client = new Client()
    .setEndpoint("https://nyc.cloud.appwrite.io/v1")
    .setProject("13854041061")
    .setKey("standard_b4b5749cfa6715c402ba28858602f7fa1c36faca0e1e9262308909c1821905c3db7029d5236f7d217d73b4f0b0b31d3e912e5a15c64f5323bfe65c12fd1bb70fe032a704fe07c1c2f046e1e1dd1791c0043358436a4eab7dca94c4ad0c3557d849fc070d891cfb3145e565e12188f98a719519f6bfcbe9663bdebbfb194b0caa");

const databases = new Databases(client);
const databaseId = "699c220e00012c539004";

console.log('--- Discovering Collections ---');
databases.listCollections(databaseId)
    .then(response => {
        console.log(`Found ${response.total} collections:`);
        response.collections.forEach(c => {
            console.log(`- NAME: ${c.name}, ID: ${c.$id}`);
        });
    })
    .catch(error => {
        console.error('Discovery Failed:', error.message);
    });
