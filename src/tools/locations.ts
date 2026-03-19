import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { GHLClient } from "../ghl-client.js";

export function registerLocationTools(server: McpServer, client: GHLClient) {
  server.tool(
    "ghl_get_location",
    "Get a GHL location (sub-account) by ID",
    { locationId: z.string().describe("The GHL location (sub-account) ID") },
    async ({ locationId }) => {
      const data = await client.getLocation(locationId);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );

  server.tool(
    "ghl_search_locations",
    "Search for GHL locations (sub-accounts) under an agency",
    {
      companyId: z.string().describe("The agency/company ID"),
      query: z.string().optional().describe("Search query"),
      limit: z.number().optional().describe("Max results"),
      skip: z.number().optional().describe("Pagination offset"),
    },
    async ({ companyId, limit, skip, query }) => {
      const params: Record<string, string> = { companyId };
      if (query) params.query = query;
      if (limit !== undefined) params.limit = String(limit);
      if (skip !== undefined) params.skip = String(skip);
      const data = await client.searchLocations(params);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );

  server.tool(
    "ghl_get_location_custom_fields",
    "Get custom fields defined for a GHL location",
    { locationId: z.string().describe("The GHL location ID") },
    async ({ locationId }) => {
      const data = await client.getLocationCustomFields(locationId);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );

  server.tool(
    "ghl_get_location_custom_values",
    "Get custom values defined for a GHL location",
    { locationId: z.string().describe("The GHL location ID") },
    async ({ locationId }) => {
      const data = await client.getLocationCustomValues(locationId);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );
}
