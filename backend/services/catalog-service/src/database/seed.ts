import { connectDatabase } from "./connection.js";
import { seedCatalog } from "./seeders/catalog.seeder.js";

const run = async () => {
  await connectDatabase();
  await seedCatalog();
  process.exit(0);
};

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
