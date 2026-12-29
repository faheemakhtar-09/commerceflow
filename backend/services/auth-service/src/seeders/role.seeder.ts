import { Role } from "../models/index.js";
import type { SystemRole } from "../config/roles.js";

const roles: { name: SystemRole; description: string }[] = [
  {
    name: "CUSTOMER",
    description: "Regular customer",
  },
  {
    name: "VENDOR",
    description: "Registered vendor",
  },
  {
    name: "ADMIN",
    description: "Platform administrator",
  },
];

export const seedRoles = async () => {
  for (const role of roles) {
    await Role.findOrCreate({
      where: { name: role.name },
      defaults: role,
    });
  }

  console.log("Roles seeded successfully");
};
