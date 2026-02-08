CREATE TABLE "acquisition" (
	"id" text PRIMARY KEY DEFAULT '019c395e-175b-7001-97dd-16f3dcdef30a' NOT NULL,
	"product_id" text NOT NULL,
	"household_id" text NOT NULL,
	"acquired_by_id" text NOT NULL,
	"quantity" integer DEFAULT 1 NOT NULL,
	"unit" varchar(16) DEFAULT 'un' NOT NULL,
	"price" integer,
	"note" text,
	"acquired_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "needed_product" (
	"id" text PRIMARY KEY DEFAULT '019c395e-1759-7000-b1cc-023f76a7f1e0' NOT NULL,
	"product_id" text NOT NULL,
	"household_id" text NOT NULL,
	"added_by_id" text NOT NULL,
	"quantity" integer DEFAULT 1 NOT NULL,
	"unit" varchar(16),
	"note" text,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "accounts" ALTER COLUMN "id" SET DEFAULT '019c395e-1757-7000-9c61-c9dc6bfb0da2';--> statement-breakpoint
ALTER TABLE "household_member" ALTER COLUMN "id" SET DEFAULT '019c395e-175b-7000-9ac7-5ff19837b607';--> statement-breakpoint
ALTER TABLE "household" ALTER COLUMN "id" SET DEFAULT '019c395e-175a-7000-8070-18758727211d';--> statement-breakpoint
ALTER TABLE "product" ALTER COLUMN "id" SET DEFAULT '019c395e-1758-7000-a0b3-0e7028f57c2c';--> statement-breakpoint
ALTER TABLE "sessions" ALTER COLUMN "id" SET DEFAULT '019c395e-175c-7000-b25c-07db2e084bd9';--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "id" SET DEFAULT '019c395e-1753-7000-91e3-0c58a5e9411d';--> statement-breakpoint
ALTER TABLE "verifications" ALTER COLUMN "id" SET DEFAULT '019c395e-175c-7001-b6a8-62943a688976';--> statement-breakpoint
ALTER TABLE "acquisition" ADD CONSTRAINT "acquisition_product_id_product_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."product"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "acquisition" ADD CONSTRAINT "acquisition_household_id_household_id_fk" FOREIGN KEY ("household_id") REFERENCES "public"."household"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "acquisition" ADD CONSTRAINT "acquisition_acquired_by_id_users_id_fk" FOREIGN KEY ("acquired_by_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "needed_product" ADD CONSTRAINT "needed_product_product_id_product_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."product"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "needed_product" ADD CONSTRAINT "needed_product_household_id_household_id_fk" FOREIGN KEY ("household_id") REFERENCES "public"."household"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "needed_product" ADD CONSTRAINT "needed_product_added_by_id_users_id_fk" FOREIGN KEY ("added_by_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "acquisition_household_idx" ON "acquisition" USING btree ("household_id");--> statement-breakpoint
CREATE INDEX "acquisition_product_idx" ON "acquisition" USING btree ("product_id");--> statement-breakpoint
CREATE INDEX "acquisition_acquired_by_idx" ON "acquisition" USING btree ("acquired_by_id");--> statement-breakpoint
CREATE INDEX "acquisition_acquired_at_idx" ON "acquisition" USING btree ("acquired_at");--> statement-breakpoint
CREATE UNIQUE INDEX "needed_product_product_unique" ON "needed_product" USING btree ("product_id");--> statement-breakpoint
CREATE INDEX "needed_product_household_idx" ON "needed_product" USING btree ("household_id");--> statement-breakpoint
CREATE INDEX "needed_product_added_by_idx" ON "needed_product" USING btree ("added_by_id");