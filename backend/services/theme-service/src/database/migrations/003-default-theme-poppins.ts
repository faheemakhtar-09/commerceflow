import { QueryInterface } from "sequelize";

const mukta = "Mukta, Arial, sans-serif";
const poppins = "Poppins, Arial, sans-serif";

const replaceFont = (queryInterface: QueryInterface, from: string, to: string) =>
  queryInterface.bulkUpdate(
    "themes",
    { font_family: to, updated_at: new Date() },
    { name: "Default", font_family: from },
  );

// Matches the old font too, so a font that an admin has chosen is left alone.
export async function up(queryInterface: QueryInterface) {
  await replaceFont(queryInterface, mukta, poppins);
}

export async function down(queryInterface: QueryInterface) {
  await replaceFont(queryInterface, poppins, mukta);
}
