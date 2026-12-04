import dns from "node:dns";
import { MongoClient, type Db } from "mongodb";

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

const options = {
  maxPoolSize: 10,
  serverSelectionTimeoutMS: 8000,
};

async function connectWithSrvFallback(uri: string): Promise<MongoClient> {
  try {
    const client = new MongoClient(uri, options);
    return await client.connect();
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (
      uri.startsWith("mongodb+srv://") &&
      (message.includes("querySrv") || message.includes("ECONNREFUSED"))
    ) {
      // Fallback to public DNS when local/ISP resolver refuses SRV lookups (common on Windows)
      dns.setServers(["8.8.8.8", "1.1.1.1"]);
      const retryClient = new MongoClient(uri, options);
      return await retryClient.connect();
    }
    throw error;
  }
}

let prodClientPromise: Promise<MongoClient> | undefined;

function getClientPromise(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI environment variable is not configured.");
  }

  if (process.env.NODE_ENV === "development") {
    if (!global._mongoClientPromise) {
      global._mongoClientPromise = connectWithSrvFallback(uri);
    }
    return global._mongoClientPromise;
  }

  if (!prodClientPromise) {
    prodClientPromise = connectWithSrvFallback(uri);
  }
  return prodClientPromise;
}

export async function getDatabase(): Promise<Db> {
  const client = await getClientPromise();
  const dbName = process.env.MONGODB_DB || "dipak_portfolio";
  return client.db(dbName);
}
