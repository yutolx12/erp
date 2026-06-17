import { defineConfig } from 'prisma/config'
import dotenv from 'dotenv'

// Load .env so process.env.DATABASE_URL is available to Prisma CLI
dotenv.config({ path: process.env.DOTENV_PATH || '.env' })

export default defineConfig({
  schemaPath: './prisma/schema.prisma',
  datasources: {
    db: {
      provider: 'mysql',
      url: process.env.DATABASE_URL,
    },
  },
})
