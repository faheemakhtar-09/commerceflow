import { Brand, Category } from "../../models/index.js";
import { slugify } from "../../utils/slugify.js";

// In menu order.
const categories = [
  { name: "Fashion", nameHi: "फ़ैशन" },
  { name: "Electronics", nameHi: "इलेक्ट्रॉनिक्स" },
  { name: "Home and kitchen", nameHi: "घर और रसोई" },
  { name: "Beauty", nameHi: "ब्यूटी" },
  { name: "Grocery", nameHi: "किराना" },
  { name: "Toys", nameHi: "खिलौने" },
];
const brands = ["Acme", "Northwind", "Contoso"];

// Sample data for development.
export const seedCatalog = async () => {
  for (const [index, { name, nameHi }] of categories.entries()) {
    const menuFields = { nameHi, sortOrder: index + 1 };
    const [category, created] = await Category.findOrCreate({
      where: { name },
      defaults: { ...menuFields, slug: slugify(name) },
    });
    // From an older seed, before categories had menu fields.
    if (!created && category.nameHi === null) await category.update(menuFields);
  }
  for (const name of brands) {
    await Brand.findOrCreate({ where: { name } });
  }

  console.log("Categories and brands seeded successfully");
};
