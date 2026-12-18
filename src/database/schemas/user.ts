import { uuid, varchar } from 'drizzle-orm/pg-core/index'
import { pgTable } from 'drizzle-orm/pg-core/table'

export const usersTable = pgTable('users', {
  id: uuid().primaryKey().defaultRandom(),
  name: varchar().notNull(),
  email: varchar().unique().notNull(),
  password: varchar().notNull(),
})
