import { QueryInterface } from "sequelize";

const oldValues = {
  primary_color: "#1976d2",
  secondary_color: "#9c27b0",
  text_color: "#212121",
  font_family: "Roboto, Arial, sans-serif",
};

const newValues = {
  primary_color: "#d63c25",
  secondary_color: "#222326",
  text_color: "#222326",
  font_family: "Mukta, Arial, sans-serif",
};

// Matches the old values too, so a default theme that an admin has already
// changed is left alone.
export async function up(queryInterface: QueryInterface) {
  await queryInterface.bulkUpdate(
    "themes",
    { ...newValues, updated_at: new Date() },
    { name: "Default", ...oldValues },
  );
}

export async function down(queryInterface: QueryInterface) {
  await queryInterface.bulkUpdate(
    "themes",
    { ...oldValues, updated_at: new Date() },
    { name: "Default", ...newValues },
  );
}
