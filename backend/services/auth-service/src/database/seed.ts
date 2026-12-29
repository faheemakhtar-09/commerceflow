import { connectDatabase } from "./connection.js";
import { seedRoles } from "../seeders/role.seeder.js";

const run = async () => {
  await connectDatabase();
  await seedRoles();
  process.exit(0);
};

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
