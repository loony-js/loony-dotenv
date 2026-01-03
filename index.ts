import fs from "fs";
import path from "path";

/**
 * Safely parse a single line of KEY=VALUE format.
 * Supports quoted values and inline comments.
 * @param {string} line
 * @returns {{ key: string, value: string } | null}
 */
function parseEnvLine(line: any) {
  const trimmed = line.trim();

  // Skip blank lines and comment lines
  if (!trimmed || trimmed.startsWith("#")) return null;

  // Find first '=' that isn't escaped
  let separatorIndex = -1;
  for (let i = 0; i < trimmed.length; i++) {
    if (trimmed[i] === "=" && trimmed[i - 1] !== "\\") {
      separatorIndex = i;
      break;
    }
  }

  if (separatorIndex === -1) {
    console.warn(`[loony-dotenv] Skipping malformed line: ${trimmed}`);
    return null;
  }

  const key = trimmed.slice(0, separatorIndex).trim();
  let value = trimmed.slice(separatorIndex + 1).trim();

  // Remove inline comments: KEY=value # comment
  const commentIndex = value.indexOf(" #");
  if (commentIndex !== -1) {
    value = value.slice(0, commentIndex).trim();
  }

  // Remove surrounding quotes
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    value = value.slice(1, -1);
  }

  // Unescape escaped '=' (i.e., KEY=va\=lue)
  value = value.replace(/\\=/g, "=");

  return { key, value };
}

/**
 * Loads variables from a .env file into process.env.
 * @param {string} envPath - Path to .env file (default: ".env")
 */
function loadEnv(envPath = ".env") {
  const absolutePath = path.resolve(envPath);

  if (!fs.existsSync(absolutePath)) {
    console.error(`[loony-dotenv] .env file not found at: ${absolutePath}`);
    return;
  }

  const fileContents = fs.readFileSync(absolutePath, "utf8");
  const lines = fileContents.split(/\r?\n/);

  for (const line of lines) {
    const parsed = parseEnvLine(line);
    if (!parsed) continue;

    const { key, value } = parsed;

    // Do not override existing environment variables
    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

export default loadEnv;
