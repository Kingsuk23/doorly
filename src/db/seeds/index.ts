import { seedUsers } from "./seed-users";
import { seedBroker } from "./seed-broker";
import { seedAgents } from "./seed-agents";
import { seedPropertyTypes } from "./seed-property-types";
import { seedFeatures } from "./seed-features";
import { seedProperties } from "./seed-property";
import { seedPropertyMember } from "./seed-property-member";
import { seedListing } from "./seed-listing";
import { seedMedia } from "./seed-media";
import { seedFeaturedListing } from "./seed-featured-listing";
import { seedOpenHouse } from "./seed-open-house";
import { seedSaleHistory } from "./seed-sale-history";
import { seedTaxHistory } from "./seed-tax-history";
import { seedActivity } from "./seed-activity";
import { generateAddresses } from "./seed-address";

async function main() {
  await generateAddresses();
  await seedUsers();
  await seedBroker();
  await seedAgents();
  await seedPropertyTypes();
  await seedFeatures();
  await seedProperties();
  await seedPropertyMember();
  await seedListing();
  await seedMedia();
  await seedFeaturedListing();
  await seedOpenHouse();
  await seedSaleHistory();
  await seedTaxHistory();
  await seedActivity;
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exit(1);
  });
