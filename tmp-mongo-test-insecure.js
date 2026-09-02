const { MongoClient } = require("mongodb");
const uri =
  "mongodb+srv://islamsaeed891_db_user:LnAEW8ZhGXnVqC47@cluster0.74lodiq.mongodb.net/?appName=Cluster0";

async function run() {
  try {
    const client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      tlsInsecure: true,
      appName: "my-app",
    });
    await client.connect();
    console.log("Connected insecurely");
    await client.close();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

run();
