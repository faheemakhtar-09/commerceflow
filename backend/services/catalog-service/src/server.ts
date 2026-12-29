import app from "./app.js";
import { env } from "./config/env.js";
import { connectDatabase } from "./database/connection.js";

const startServer = async (): Promise<void> => {
  try {
    await connectDatabase();

    app.listen(env.PORT, () => {
      console.log(`Catalog Service running at http://localhost:${env.PORT}`);
    });
  } catch (error) {
    console.error("Failed to start Catalog Service:", error);
    process.exit(1);
  }
};

startServer();
