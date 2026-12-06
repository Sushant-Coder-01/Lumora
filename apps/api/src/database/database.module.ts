import {
  Global,
  Inject,
  Logger,
  Module,
  OnApplicationShutdown,
} from "@nestjs/common";
import * as schema from "./schema";
import { drizzle, NodePgDatabase } from "drizzle-orm/node-postgres";
import { ConfigService } from "@nestjs/config";
import { Env } from "../config/env.schema";
import { Pool } from "pg";

export const DB = Symbol("DB");
const PG_POOL = Symbol("PG_POOL");

export type Database = NodePgDatabase<typeof schema>;

@Global()
@Module({
  providers: [
    {
      provide: PG_POOL,
      inject: [ConfigService],
      useFactory: (config: ConfigService<Env, true>) => {
        const pool = new Pool({
          connectionString: config.get("DATABASE_URL", { infer: true }),
          max: 10,
          idleTimeoutMillis: 30_000,
          connectionTimeoutMillis: 5_000,
        });
        pool.on("error", (err) => {
          new Logger("Database").error(`Idle client error: ${err.message}`);
        });
        return pool;
      },
    },
    {
      provide: DB,
      inject: [PG_POOL],
      useFactory: (pool: Pool): Database =>
        drizzle(pool, { schema, casing: "snake_case" }),
    },
  ],
  exports: [DB],
})
export class DatabaseModule implements OnApplicationShutdown {
  constructor(@Inject(PG_POOL) private readonly pool: Pool) {}

  async onApplicationShutdown() {
    await this.pool.end();
  }
}
