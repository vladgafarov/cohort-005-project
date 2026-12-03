import * as fs from "node:fs";
import * as path from "node:path";
import * as sandcastle from "@ai-hero/sandcastle";

export const outputDir = (): string => process.env.OUTPUT_DIR ?? "/tmp";

export const required = (name: string): string => {
  const value = process.env[name];
  if (!value) {
    console.error(`Missing required env var: ${name}`);
    process.exit(1);
  }
  return value;
};

export const writeJson = (filename: string, value: unknown): void => {
  fs.mkdirSync(outputDir(), { recursive: true });
  fs.writeFileSync(
    path.join(outputDir(), filename),
    JSON.stringify(value, null, 2)
  );
};

// The one agent every factory workflow runs: OpenCode, on the opencode-go
// provider, glm-5.3. It authenticates with an API key. To point the factory
// at another model or provider, change the model id here and the matching
// secret in the workflow's env.
//
// Sandcastle runs every agent with its permission checks skipped, so it can
// use any tool.
export const agent = () =>
  sandcastle.opencode("opencode-go/glm-5.3", {
    env: {
      OPENCODE_GO_API_KEY: required("OPENCODE_GO_API_KEY"),
    },
  });
