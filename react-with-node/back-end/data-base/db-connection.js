import { MongoClient } from "mongodb";
const mongoUrl = 'mongodb+srv://chandeepsharma828_db_user:design%401997@clusterdesign.glglypc.mongodb.net/';

const dataBaseName = 'Architect-Designs';
const mongoClient = new MongoClient(mongoUrl);

async function db(){
  let connection = await mongoClient.connect();
  const db = connection.db(dataBaseName);
  return db
};

export default db;