import app from "./app.js";
import { env } from "./config/env.js";

app.listen(env.PORT, (error) => {
  if (error) {
    console.error("Failed to start API Gateway:", error);
    process.exit(1);
  }
  console.log(`API Gateway running at http://localhost:${env.PORT}`);
});
