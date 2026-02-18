import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    // DIRECT_URL (non-pooled) is used by Prisma CLI for migrations/db push
    url: env("DIRECT_URL"),
  },
});
