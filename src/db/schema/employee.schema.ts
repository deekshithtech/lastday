import {
  pgTable, serial, varchar, timestamp,
  decimal, boolean, text, char, pgEnum,integer
} from "drizzle-orm/pg-core";

export const employeeStatus = pgEnum(
  'employee_status',
  ['activa', 'inactiva', 'rejecta']
);

export const employees1 = pgTable("employees", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  email: varchar("email", { length: 150 }).unique().notNull(),
  price: decimal('price', { precision: 3, scale: 2 }),
  createdAt: timestamp("created_at").defaultNow(),
  dilivered: boolean("is_delivered"),
  description: text("description"),
  barcode: char("barcode", { length: 10 }),
  moode: employeeStatus("status").default("activa"),
});

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 150 }).unique().notNull(),
  password: varchar("password", { length: 255 }).notNull(),
});

export const userDetails = pgTable("user_details", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  name: varchar("name", { length: 100 }),
  age: integer("age"),
});
