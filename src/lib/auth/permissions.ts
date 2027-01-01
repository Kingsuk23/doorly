import { createAccessControl } from "better-auth/plugins/access";
import { defaultStatements, adminAc } from "better-auth/plugins/admin/access";

const statement = {
  ...defaultStatements,
  property: ["create", "update", "delete"],
  like: ["create", "delete"],
  save_search: ["create", "delete"],
  agent_creation: ["create", "update", "delete", "read", "ban"],
  broker: ["create", "delete", "ban"],
  listing: ["create", "update", "delete", "read"],
  invite: ["create", "delete", "accept"],
  book_tour: ["create", "cancel", "read"],
  feature_listing: ["create", "delete"],
  media: ["create", "delete", "update"],
  property_member: ["create", "delete"],
} as const;

const ac = createAccessControl(statement);

const user = ac.newRole({
  property: ["create", "update", "delete"],
  like: ["create", "delete"],
  save_search: ["create", "delete"],
  agent_creation: ["create"],
  broker: ["create"],
  invite: ["create", "delete"],
  book_tour: ["create", "read"],
  property_member: ["create", "delete"],
});

const agent = ac.newRole({
  property: ["create", "update", "delete"],
  like: ["create", "delete"],
  save_search: ["create", "delete"],
  agent_creation: ["update", "delete", "read"],
  invite: ["create", "delete", "accept"],
  listing: ["create", "update", "delete", "read"],
  book_tour: ["cancel", "read"],
  feature_listing: ["create", "delete"],
  media: ["create", "delete", "update"],
});

const admin = ac.newRole({
  ...adminAc.statements,
  like: ["create", "delete"],
  save_search: ["create", "delete"],
  agent_creation: ["delete", "ban"],
  broker: ["delete", "ban"],
  invite: ["create", "delete"],
  book_tour: ["create", "cancel"],
});

export { user, agent, admin, ac };
