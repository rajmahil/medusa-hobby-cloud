import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20260122120000 extends Migration {
  async up(): Promise<void> {
    this.addSql(
      'create table if not exists "brand" ("id" text not null, "handle" text not null, "name" text not null, "thumnail" text null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "brand_pkey" primary key ("id"));',
    );

    this.addSql(
      'CREATE UNIQUE INDEX IF NOT EXISTS "IDX_brand_handle_unique" ON "brand" (handle) WHERE deleted_at IS NULL;',
    );

    this.addSql(
      'CREATE INDEX IF NOT EXISTS "IDX_brand_deleted_at" ON "brand" (deleted_at) WHERE deleted_at IS NOT NULL;',
    );
  }
}
