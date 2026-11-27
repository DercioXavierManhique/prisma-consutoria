import {
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  role: text('role').notNull().default('member'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const clientRequests = pgTable('client_requests', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  organization: text('organization').default(''),
  email: text('email').notNull(),
  userEmail: text('user_email').default('').notNull(),
  interest: text('interest').notNull(),
  message: text('message').notNull(),
  status: text('status').notNull().default('novo'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const clientDeliverables = pgTable('client_deliverables', {
  id: serial('id').primaryKey(),
  clientEmail: text('client_email').notNull(),
  requestId: integer('request_id').references(() => clientRequests.id, {
    onDelete: 'set null',
  }),
  title: text('title').notNull(),
  summary: text('summary').notNull(),
  documentUrl: text('document_url').default('').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const discussions = pgTable('discussions', {
  id: serial('id').primaryKey(),
  topic: text('topic').notNull(),
  title: text('title').notNull(),
  excerpt: text('excerpt').notNull(),
  authorName: text('author_name').notNull(),
  authorEmail: text('author_email').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const discussionReplies = pgTable('discussion_replies', {
  id: serial('id').primaryKey(),
  discussionId: integer('discussion_id')
    .references(() => discussions.id, { onDelete: 'cascade' })
    .notNull(),
  authorName: text('author_name').notNull(),
  authorEmail: text('author_email').notNull(),
  text: text('text').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const groupMembers = pgTable(
  'group_members',
  {
    id: serial('id').primaryKey(),
    groupId: text('group_id').notNull(),
    userEmail: text('user_email').notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex('group_members_group_user_idx').on(
      table.groupId,
      table.userEmail
    ),
  ]
);
