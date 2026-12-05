import type { BsiBotMigration } from "./migration";

function rebranded(column: string): string {
  return `REPLACE(REPLACE(REPLACE(REPLACE(${column}, 'OpenBot', 'BsiBot'), 'OPENBOT', 'BSIBOT'), 'openBot', 'bsiBot'), 'openbot', 'bsibot')`;
}

export const migration: BsiBotMigration = {
  version: 74,
  name: "rebrand-agent-text",
  up: (db) => {
    db.exec(`
      UPDATE projection_agents
        SET agent_json = ${rebranded("agent_json")}
        WHERE agent_json LIKE '%openbot%';
      UPDATE OR IGNORE projection_agent_memories
        SET text = ${rebranded("text")}, normalized_text = ${rebranded("normalized_text")}
        WHERE text LIKE '%openbot%' OR normalized_text LIKE '%openbot%';
      UPDATE projection_agent_routines
        SET name = ${rebranded("name")}, instruction = ${rebranded("instruction")}
        WHERE name LIKE '%openbot%' OR instruction LIKE '%openbot%';
      UPDATE orchestration_events
        SET payload_json = ${rebranded("payload_json")}
        WHERE aggregate_type IN ('agents', 'agent-memory', 'agent-routine')
          AND payload_json LIKE '%openbot%';
    `);
  },
};
