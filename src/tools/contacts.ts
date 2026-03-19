import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { GHLClient } from "../ghl-client.js";

export function registerContactTools(server: McpServer, client: GHLClient) {
  server.tool(
    "ghl_get_contact",
    "Get a GHL contact by ID",
    { contactId: z.string().describe("The GHL contact ID") },
    async ({ contactId }) => {
      const data = await client.getContact(contactId);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );

  server.tool(
    "ghl_search_contacts",
    "Search for contacts in a GHL location",
    {
      query: z.string().describe("Search query (name, email, phone, etc.)"),
      locationId: z
        .string()
        .optional()
        .describe("Location (sub-account) ID — uses default if omitted"),
    },
    async ({ query, locationId }) => {
      const data = await client.searchContacts(query, locationId);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );

  server.tool(
    "ghl_create_contact",
    "Create a new contact in GHL",
    {
      firstName: z.string().optional(),
      lastName: z.string().optional(),
      email: z.string().email().optional(),
      phone: z.string().optional(),
      companyName: z.string().optional(),
      tags: z.array(z.string()).optional(),
      locationId: z
        .string()
        .optional()
        .describe("Location (sub-account) ID — uses default if omitted"),
    },
    async ({ locationId, ...rest }) => {
      const data = await client.createContact(rest as Record<string, unknown>, locationId);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );

  server.tool(
    "ghl_update_contact",
    "Update an existing GHL contact",
    {
      contactId: z.string().describe("The GHL contact ID to update"),
      firstName: z.string().optional(),
      lastName: z.string().optional(),
      email: z.string().email().optional(),
      phone: z.string().optional(),
      companyName: z.string().optional(),
      tags: z.array(z.string()).optional(),
    },
    async ({ contactId, ...rest }) => {
      const data = await client.updateContact(contactId, rest as Record<string, unknown>);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );

  server.tool(
    "ghl_delete_contact",
    "Delete a GHL contact by ID",
    { contactId: z.string().describe("The GHL contact ID to delete") },
    async ({ contactId }) => {
      const data = await client.deleteContact(contactId);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );

  server.tool(
    "ghl_add_contact_tags",
    "Add tags to a GHL contact",
    {
      contactId: z.string().describe("The GHL contact ID"),
      tags: z.array(z.string()).describe("Tags to add"),
    },
    async ({ contactId, tags }) => {
      const data = await client.addContactTags(contactId, tags);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );

  server.tool(
    "ghl_remove_contact_tags",
    "Remove tags from a GHL contact",
    {
      contactId: z.string().describe("The GHL contact ID"),
      tags: z.array(z.string()).describe("Tags to remove"),
    },
    async ({ contactId, tags }) => {
      const data = await client.removeContactTags(contactId, tags);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );

  server.tool(
    "ghl_add_contact_note",
    "Add a note to a GHL contact",
    {
      contactId: z.string().describe("The GHL contact ID"),
      body: z.string().describe("Note content"),
      userId: z.string().optional().describe("User ID to attribute the note to"),
    },
    async ({ contactId, body, userId }) => {
      const data = await client.addContactNote(contactId, body, userId);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );

  server.tool(
    "ghl_get_contact_notes",
    "Get all notes for a GHL contact",
    { contactId: z.string().describe("The GHL contact ID") },
    async ({ contactId }) => {
      const data = await client.getContactNotes(contactId);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );

  server.tool(
    "ghl_get_contact_appointments",
    "Get all appointments for a GHL contact",
    { contactId: z.string().describe("The GHL contact ID") },
    async ({ contactId }) => {
      const data = await client.getContactAppointments(contactId);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );
}
