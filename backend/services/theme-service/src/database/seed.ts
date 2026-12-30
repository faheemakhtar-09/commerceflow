import MenuItem from "../models/menu-item.model.js";
import { connectDatabase } from "./connection.js";

const links = [
  { section: "HEADER", label: "Sankranti sale", labelHi: "संक्रांति सेल", url: "/sale" },
  { section: "HELP", label: "Contact us", labelHi: "संपर्क करें", url: "/contact" },
  { section: "HELP", label: "Returns", labelHi: "वापसी", url: "/returns" },
  { section: "HELP", label: "Track order", labelHi: "ऑर्डर ट्रैक करें", url: "/track-order" },
  { section: "COMPANY", label: "About us", labelHi: "हमारे बारे में", url: "/about" },
  { section: "COMPANY", label: "Sell with us", labelHi: "हमारे साथ बेचें", url: "/sell" },
  { section: "LEGAL", label: "Terms", labelHi: "शर्तें", url: "/terms" },
  { section: "LEGAL", label: "Privacy policy", labelHi: "गोपनीयता नीति", url: "/privacy" },
];

// Sample data for development. Running it again adds nothing twice.
const run = async () => {
  await connectDatabase();
  for (const [index, { section, url, ...labels }] of links.entries()) {
    await MenuItem.findOrCreate({
      where: { section, url },
      defaults: { ...labels, sortOrder: index + 1 },
    });
  }
  console.log("Menu links seeded successfully");
  process.exit(0);
};

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
