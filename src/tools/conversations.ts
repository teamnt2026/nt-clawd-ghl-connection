import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { GHLClient } from "../ghl-client.js";

export function registerConversationTools(server: McpServer, client: GHLClient) {
  server.tool(
    "ghl_get_conversation",
    "Get a GHL conversation by ID",
    { conversationId: z.string().describe("The GHL conversation ID") },
    async ({ conversationId }) => {
      const data = await client.getConversation(conversationId);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );

  server.tool(
    "ghl_search_conversations",
    "Search conversations in a GHL location",
    {
      locationId: z
        .string()
        .optional()
        .describe("Location (sub-account) ID — uses default if omitted"),
      contactId: z.string().optional().describe("Filter by contact ID"),
      assignedTo: z.string().optional().describe("Filter by assigned user ID"),
      status: z
        .enum(["all", "read", "unread", "starred", "recents"])
        .optional()
        .describe("Filter by conversation status"),
      limit: z.number().optional().describe("Max results (default 20)"),
    },
    async ({ locationId, limit, ...rest }) => {
      const params: Record<string, string> = {};
      if (locationId) params.locationId = locationId;
      if (limit) params.limit = String(limit);
      for (const [k, v] of Object.entries(rest)) {
        if (v !== undefined) params[k] = String(v);
      }
      const data = await client.searchConversations(params);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );

  server.tool(
    "ghl_create_conversation",
    "Create a new GHL conversation",
    {
      locationId: z.string().describe("Location (sub-account) ID"),
      contactId: z.string().describe("Contact ID to create conversation with"),
    },
    async (args) => {
      const data = await client.createConversation(args as Record<string, unknown>);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );

  server.tool(
    "ghl_get_messages",
    "Get messages for a GHL conversation",
    { conversationId: z.string().describe("The GHL conversation ID") },
    async ({ conversationId }) => {
      const data = await client.getMessages(conversationId);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );

  server.tool(
    "ghl_send_message",
    "Send a message in a GHL conversation",
    {
      conversationId: z.string().describe("The GHL conversation ID"),
      type: z
        .enum(["SMS", "Email", "WhatsApp", "GMB", "IG", "FB", "Custom", "Live_Chat"])
        .describe("Message channel type"),
      message: z.string().describe("Message body text"),
      subject: z.string().optional().describe("Email subject (required for Email type)"),
      html: z.string().optional().describe("HTML body (for Email type)"),
      fromName: z.string().optional().describe("Sender name override"),
      fromEmail: z.string().optional().describe("Sender email override"),
    },
    async ({ conversationId, ...rest }) => {
      const data = await client.sendMessage(
        conversationId,
        rest as Record<string, unknown>
      );
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );
}
