
import { Umzug, SequelizeStorage } from "umzug";
import { sequelize } from "./connection.js";
import { readdir } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const migrationsDir = path.join(currentDir, "migrations");

const migrationFiles = (await readdir(migrationsDir))
  .filter((file) => file.endsWith(".ts"))
  .sort();

const migrator = new Umzug({
  migrations: migrationFiles.map((file) => ({
    name: file,
    up: async () => {
      const migration = await import(
        pathToFileURL(path.join(migrationsDir, file)).href
      );
      await migration.up(sequelize.getQueryInterface());
    },
    down: async () => {
      const migration = await import(
        pathToFileURL(path.join(migrationsDir, file)).href
      );
      await migration.down(sequelize.getQueryInterface());
    },
  })),
  context: sequelize.getQueryInterface(),
  storage: new SequelizeStorage({ sequelize }),
  logger: console,
});

try {
  await sequelize.authenticate();
  await migrator.up();
  console.log("Migrations completed successfully");
} catch (error) {
  console.error("Migration failed:", error);
  process.exitCode = 1;
} finally {
  await sequelize.close();
}
