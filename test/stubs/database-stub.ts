import IDatabase from "../../src/interfaces/database/database.interface";

// In-memory stand-in for IDatabase so tests never open a real MongoDB
// connection (driver 8 rejects invalid URIs and would crash jest workers
// via unhandled rejections). Tests spy on the methods as needed.
export default function createDatabaseStub(): IDatabase {
    return {
        find: async () => [],
        save: async () => undefined,
        close: async () => undefined,
    };
}