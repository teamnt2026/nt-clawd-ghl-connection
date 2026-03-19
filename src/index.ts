import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { createServer } from "./server.js";

const apiKey = process.env.GHL_API_KEY;
if (!apiKey) {
  console.error("Error: GHL_API_KEY environment variable is required");
  process.exit(1);
}

const locationId = process.env.GHL_LOCATION_ID;

const server = createServer(apiKey, locationId);
const transport = new StdioServerTransport();

await server.connect(transport);
