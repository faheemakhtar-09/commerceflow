import app from "./app.js";
import { env } from "./config/env.js";
import { connectDatabase } from "./database/connection.js";

const startServer = async (): Promise<void> => {
  try {
    await connectDatabase();

    app.listen(env.PORT, () => {
      console.log(`Theme Service running at http://localhost:${env.PORT}`);
    });
  } catch (error) {
    console.error("Failed to start Theme Service:", error);
    process.exit(1);
  }
};

startServer();
