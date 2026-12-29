import { Brand, Category } from "../../models/index.js";

const categories = ["Electronics", "Clothing", "Shoes", "Home", "Books"];
const brands = ["Acme", "Northwind", "Contoso"];

// Sample data for development.
export const seedCatalog = async () => {
  for (const name of categories) {
    await Category.findOrCreate({ where: { name } });
  }
  for (const name of brands) {
    await Brand.findOrCreate({ where: { name } });
  }

  console.log("Categories and brands seeded successfully");
};
