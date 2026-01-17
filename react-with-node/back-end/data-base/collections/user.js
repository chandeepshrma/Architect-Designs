import db from "../db-connection.js";

const collectionName = 'Users';

const usersCollection = async () => {
    const dataBase = await db();
    const collection = dataBase.collection(collectionName);
    return collection
}

export default usersCollection;