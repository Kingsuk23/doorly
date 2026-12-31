import { randomBytes, randomUUID } from "node:crypto";
import { db } from "@/db";
import { user } from "../schemas/user-db-schema";
import { property } from "../schemas/property-db-schema";
import { view } from "../schemas/view-db-schema";
import { tour } from "../schemas/tour-db-schema";
import { favorite } from "../schemas/favorite-db-schema";

const pick = <T>(items: T[]) => items[Math.floor(Math.random() * items.length)];

const dayFromNow = (offset: number) =>
  new Date(Date.now() + offset * 86_400_000).toISOString().slice(0, 10);

export async function seedActivity() {
  const users = await db.select({ id: user.id }).from(user);
  const properties = await db.select({ id: property.id }).from(property);

  if (!users.length || !properties.length) {
    throw new Error("Seed users and properties first");
  }

  await db
    .insert(view)
    .values(
      Array.from({ length: 1000 }, () => ({
        propertyId: pick(properties).id,
        view_hash: randomBytes(32).toString("hex"),
        viewDate: dayFromNow(-Math.floor(Math.random() * 30)),
      })),
    )
    .onConflictDoNothing();

  await db.insert(tour).values(
    Array.from({ length: 1000 }, (_, i) => {
      const type = i % 2 === 0 ? ("virtual" as const) : ("in-person" as const);
      const hour = 9 + (i % 8);
      const pad = (n: number) => String(n).padStart(2, "0");

      return {
        agentUserId: pick(users).id,
        userId: pick(users).id,
        propertyId: pick(properties).id,
        tour_type: type,
        name: `Test Visitor ${i + 1}`,
        phone: `555010${pad(i)}`,
        note: "Seeded tour",
        date: dayFromNow(i + 1),
        startTime: `${pad(hour)}:00:00`,
        endTime: `${pad(hour + 1)}:00:00`,
        isCancelled: i === 3,
        virtual_link:
          type === "virtual"
            ? `https://meet.jit.si/tour-${randomUUID()}`
            : null,
        updatedAt: new Date(),
      };
    }),
  );

  await db
    .insert(favorite)
    .values(
      Array.from({ length: 1000 }, () => ({
        userId: pick(users).id,
        propertyId: pick(properties).id,
      })),
    )
    .onConflictDoNothing();
}

seedActivity()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exit(1);
  });
