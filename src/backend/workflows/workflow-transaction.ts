import type { BsiBotDatabase } from "../bsibot-database";
import { withTransaction } from "../database/sqlite-transaction";

export function workflowTransaction<T>(database: BsiBotDatabase, work: () => T): T {
  return withTransaction(database.connection, work);
}
