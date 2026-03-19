import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { GHLClient } from "../ghl-client.js";

export function registerOpportunityTools(server: McpServer, client: GHLClient) {
  server.tool(
    "ghl_get_opportunity",
    "Get a GHL opportunity by ID",
    { opportunityId: z.string().describe("The GHL opportunity ID") },
    async ({ opportunityId }) => {
      const data = await client.getOpportunity(opportunityId);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );

  server.tool(
    "ghl_search_opportunities",
    "Search opportunities in a GHL pipeline",
    {
      locationId: z
        .string()
        .optional()
        .describe("Location (sub-account) ID — uses default if omitted"),
      pipelineId: z.string().optional().describe("Filter by pipeline ID"),
      pipelineStageId: z.string().optional().describe("Filter by pipeline stage ID"),
      contactId: z.string().optional().describe("Filter by contact ID"),
      status: z
        .enum(["open", "won", "lost", "abandoned", "all"])
        .optional()
        .describe("Filter by opportunity status"),
      query: z.string().optional().describe("Search by name or contact name"),
      limit: z.number().optional().describe("Max results to return (default 20)"),
    },
    async ({ locationId, limit, ...rest }) => {
      const params: Record<string, string> = {};
      if (locationId) params.location_id = locationId;
      if (limit) params.limit = String(limit);
      for (const [k, v] of Object.entries(rest)) {
        if (v !== undefined) params[k] = String(v);
      }
      const data = await client.searchOpportunities(params);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );

  server.tool(
    "ghl_create_opportunity",
    "Create a new opportunity in GHL",
    {
      pipelineId: z.string().describe("The pipeline ID"),
      locationId: z.string().describe("The location (sub-account) ID"),
      name: z.string().describe("Opportunity name"),
      pipelineStageId: z.string().optional().describe("Pipeline stage ID"),
      status: z
        .enum(["open", "won", "lost", "abandoned"])
        .optional()
        .describe("Opportunity status"),
      contactId: z.string().optional().describe("Associated contact ID"),
      monetaryValue: z.number().optional().describe("Deal value"),
      assignedTo: z.string().optional().describe("User ID to assign to"),
    },
    async (args) => {
      const data = await client.createOpportunity(args as Record<string, unknown>);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );

  server.tool(
    "ghl_update_opportunity",
    "Update an existing GHL opportunity",
    {
      opportunityId: z.string().describe("The GHL opportunity ID"),
      name: z.string().optional(),
      pipelineStageId: z.string().optional(),
      status: z.enum(["open", "won", "lost", "abandoned"]).optional(),
      monetaryValue: z.number().optional(),
      assignedTo: z.string().optional(),
    },
    async ({ opportunityId, ...rest }) => {
      const data = await client.updateOpportunity(
        opportunityId,
        rest as Record<string, unknown>
      );
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );

  server.tool(
    "ghl_delete_opportunity",
    "Delete a GHL opportunity by ID",
    { opportunityId: z.string().describe("The GHL opportunity ID to delete") },
    async ({ opportunityId }) => {
      const data = await client.deleteOpportunity(opportunityId);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );

  server.tool(
    "ghl_update_opportunity_status",
    "Update the status of a GHL opportunity",
    {
      opportunityId: z.string().describe("The GHL opportunity ID"),
      status: z
        .enum(["open", "won", "lost", "abandoned"])
        .describe("New status"),
    },
    async ({ opportunityId, status }) => {
      const data = await client.updateOpportunityStatus(opportunityId, status);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );

  server.tool(
    "ghl_get_pipelines",
    "List all pipelines for a GHL location",
    {
      locationId: z
        .string()
        .optional()
        .describe("Location (sub-account) ID — uses default if omitted"),
    },
    async ({ locationId }) => {
      const data = await client.getPipelines(locationId);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );
}
