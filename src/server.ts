import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { GHLClient } from "./ghl-client.js";
import { registerContactTools } from "./tools/contacts.js";
import { registerOpportunityTools } from "./tools/opportunities.js";
import { registerConversationTools } from "./tools/conversations.js";
import { registerCalendarTools } from "./tools/calendars.js";
import { registerLocationTools } from "./tools/locations.js";

export function createServer(apiKey: string, locationId?: string): McpServer {
  const server = new McpServer({
    name: "nt-clawd-ghl-connection",
    version: "1.0.0",
  });

  const client = new GHLClient(apiKey, locationId);

  registerContactTools(server, client);
  registerOpportunityTools(server, client);
  registerConversationTools(server, client);
  registerCalendarTools(server, client);
  registerLocationTools(server, client);

  return server;
}
