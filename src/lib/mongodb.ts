import { MongoClient, Db } from "mongodb";

const MONGODB_URI = process.env.MONGODB_URI!;
const DB_NAME = "tonda-ecommerce";

/* ── Singleton pattern: one MongoClient for the entire app lifecycle ── */
let cachedClient: MongoClient | null = null;
let cachedDb: Db | null = null;

export async function getDb(): Promise<Db> {
  /* Return cached instance if available */
  if (cachedClient && cachedDb) {
    return cachedDb;
  }

  /* Validate environment variable */
  if (!MONGODB_URI) {
    throw new Error(
      "MONGODB_URI environment variable is not defined. Please set it in .env.local"
    );
  }

  try {
    const client = new MongoClient(MONGODB_URI, {
      maxPoolSize: 10,
      minPoolSize: 2,
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 10000,
    });

    await client.connect();
    const db = client.db(DB_NAME);

    /* Cache for subsequent calls */
    cachedClient = client;
    cachedDb = db;

    console.log("[MongoDB] Connected successfully to", DB_NAME);
    return db;
  } catch (error) {
    console.error("[MongoDB] Connection failed:", error);
    throw new Error("Failed to connect to MongoDB");
  }
}

/* ── Graceful shutdown handler ── */
export async function closeDbConnection(): Promise<void> {
  if (cachedClient) {
    await cachedClient.close();
    cachedClient = null;
    cachedDb = null;
    console.log("[MongoDB] Connection closed");
  }
}

/* ── Ensure indexes on collections ── */
export async function ensureIndexes(): Promise<void> {
  const db = await getDb();

  /* Products index: slug is unique */
  await db.collection("products").createIndex({ slug: 1 }, { unique: true });
  await db.collection("products").createIndex({ category: 1 });
  await db.collection("products").createIndex({ createdAt: -1 });

  /* Users index: email is unique */
  await db.collection("users").createIndex({ email: 1 }, { unique: true });

  /* Orders index */
  await db.collection("orders").createIndex({ userId: 1 });
  await db.collection("orders").createIndex({ createdAt: -1 });
  await db.collection("orders").createIndex({ status: 1 });

  console.log("[MongoDB] Indexes ensured");
}