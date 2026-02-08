ALTER TABLE "accounts" ALTER COLUMN "id" SET DEFAULT '019c3a4d-ed3f-7000-a6ce-8caf20c162b4';--> statement-breakpoint
ALTER TABLE "acquisition" ALTER COLUMN "id" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "household_member" ALTER COLUMN "id" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "household" ALTER COLUMN "id" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "needed_product" ALTER COLUMN "id" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "product" ALTER COLUMN "id" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "sessions" ALTER COLUMN "id" SET DEFAULT '019c3a4d-ed43-7000-82a0-10565b0abff1';--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "id" SET DEFAULT '019c3a4d-ed3b-7000-bdcd-61c670d922d4';--> statement-breakpoint
ALTER TABLE "verifications" ALTER COLUMN "id" SET DEFAULT '019c3a4d-ed43-7001-b99d-433411e09b4c';