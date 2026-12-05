// @vitest-environment node
import { DatabaseSync } from "node:sqlite";
import { afterEach, describe, expect, it } from "vitest";
import { migrateBsiBotDatabase } from "./bsibot-database-schema";

const databases: DatabaseSync[] = [];
afterEach(() => {
  for (const db of databases.splice(0)) db.close();
});

function databaseAt(version: number): DatabaseSync {
  const db = new DatabaseSync(":memory:");
  databases.push(db);
  db.exec(`CREATE TABLE schema_migrations(version INTEGER PRIMARY KEY, applied_at TEXT NOT NULL);
    CREATE TEMP TRIGGER stop_at_version BEFORE INSERT ON schema_migrations WHEN new.version > ${version}
    BEGIN SELECT RAISE(ABORT, 'fixture stop'); END;`);
  expect(() => migrateBsiBotDatabase(db)).toThrow(`migration to version ${version + 1} failed`);
  db.exec("DROP TRIGGER stop_at_version");
  return db;
}

function seed(db: DatabaseSync): void {
  const agent = JSON.stringify({
    id: "a1",
    name: "OpenBot Helper",
    instructions: "Use OPENBOT and openbot.run, not openBot.",
  });
  db.prepare(
    "INSERT INTO projection_agents (agent_id, thread_id, model, updated_at, sort_order, agent_json, last_event_sequence) VALUES (?, NULL, 'm', NULL, 0, ?, 1)",
  ).run("a1", agent);
  db.prepare(
    'INSERT INTO projection_agents (agent_id, thread_id, model, updated_at, sort_order, agent_json, last_event_sequence) VALUES (\'a2\', NULL, \'m\', NULL, 1, \'{"id":"a2","name":"Plain"}\', 2)',
  ).run();
  const insertEvent = db.prepare(
    "INSERT INTO orchestration_events (event_id, command_id, aggregate_type, aggregate_id, event_type, occurred_at, payload_json) VALUES (?, ?, ?, ?, 'x', '2026-01-01T00:00:00.000Z', ?)",
  );
  insertEvent.run("e1", "c1", "agents", "agents", agent);
  insertEvent.run("e2", "c2", "agent-memory", "a1", '{"text":"OpenBot likes tea"}');
  insertEvent.run("e3", "c3", "thread", "t1", '{"text":"OpenBot in a chat"}');
}

describe("Rebrand agent text migration", () => {
  it("rewrites the brand in agent rows and agent events and leaves other rows alone", () => {
    const db = databaseAt(73);
    seed(db);
    migrateBsiBotDatabase(db);
    expect(
      db
        .prepare("SELECT agent_json FROM projection_agents ORDER BY agent_id")
        .all()
        .map((row) => row.agent_json),
    ).toEqual([
      JSON.stringify({
        id: "a1",
        name: "FronBot Helper",
        instructions: "Use BSIBOT and bsiautomacao.com.br, not bsiBot.",
      }),
      '{"id":"a2","name":"Plain"}',
    ]);
    expect(
      db
        .prepare("SELECT event_id, payload_json FROM orchestration_events ORDER BY event_id")
        .all()
        .map((row) => row.payload_json),
    ).toEqual([
      JSON.stringify({
        id: "a1",
        name: "FronBot Helper",
        instructions: "Use BSIBOT and bsiautomacao.com.br, not bsiBot.",
      }),
      '{"text":"FronBot likes tea"}',
      '{"text":"OpenBot in a chat"}',
    ]);
    expect(db.prepare("PRAGMA integrity_check").get()).toEqual({ integrity_check: "ok" });
  });

  it("rolls back after a failure, then retries", () => {
    const db = databaseAt(73);
    seed(db);
    db.exec(`CREATE TEMP TRIGGER fail_marker BEFORE INSERT ON schema_migrations WHEN new.version = 74
      BEGIN SELECT RAISE(ABORT, 'late failure'); END;`);
    expect(() => migrateBsiBotDatabase(db)).toThrow("migration to version 74 failed");
    expect(db.prepare("SELECT agent_json FROM projection_agents WHERE agent_id = 'a1'").get()?.agent_json).toContain(
      "OpenBot",
    );
    db.exec("DROP TRIGGER fail_marker");
    migrateBsiBotDatabase(db);
    expect(db.prepare("SELECT agent_json FROM projection_agents WHERE agent_id = 'a1'").get()?.agent_json).toContain(
      "FronBot",
    );
  });
});
