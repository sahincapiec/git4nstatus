import { MongoClient } from "mongodb";

const uri = `${process.env.DATABASE_URI}:${process.env.DATABASE_PORT}/`;

MongoClient.connect(uri).then(async (client) => {
    try {
        console.log(`Database '${process.env.DATABASE_NAME}' created!`);
        const dbo = client.db(`${process.env.DATABASE_NAME}`);
        for (const collection of ['events', 'gists']) {
            await dbo.createCollection(collection);
            console.log(`Collection '${collection}' created!`);
        }
    } catch (err) {
        await client.close();
        throw err;
    }
    await client.close();
}).catch((err) => {
    throw err;
});