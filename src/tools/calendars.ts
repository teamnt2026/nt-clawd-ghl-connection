import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { GHLClient } from "../ghl-client.js";

export function registerCalendarTools(server: McpServer, client: GHLClient) {
  server.tool(
    "ghl_get_calendars",
    "List all calendars for a GHL location",
    {
      locationId: z
        .string()
        .optional()
        .describe("Location (sub-account) ID — uses default if omitted"),
    },
    async ({ locationId }) => {
      const data = await client.getCalendars(locationId);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );

  server.tool(
    "ghl_get_calendar",
    "Get a specific GHL calendar by ID",
    { calendarId: z.string().describe("The GHL calendar ID") },
    async ({ calendarId }) => {
      const data = await client.getCalendar(calendarId);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );

  server.tool(
    "ghl_get_appointments",
    "Get appointments for a GHL calendar",
    {
      calendarId: z.string().describe("The GHL calendar ID"),
      startTime: z
        .string()
        .optional()
        .describe("Start date/time filter in ISO 8601 format"),
      endTime: z
        .string()
        .optional()
        .describe("End date/time filter in ISO 8601 format"),
    },
    async ({ calendarId, startTime, endTime }) => {
      const params: Record<string, string> = {};
      if (startTime) params.startTime = startTime;
      if (endTime) params.endTime = endTime;
      const data = await client.getAppointments(calendarId, params);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );

  server.tool(
    "ghl_get_appointment",
    "Get a specific GHL appointment by ID",
    { appointmentId: z.string().describe("The GHL appointment ID") },
    async ({ appointmentId }) => {
      const data = await client.getAppointment(appointmentId);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );

  server.tool(
    "ghl_create_appointment",
    "Create a new appointment in a GHL calendar",
    {
      calendarId: z.string().describe("The GHL calendar ID"),
      locationId: z.string().describe("The location (sub-account) ID"),
      contactId: z.string().describe("Contact ID for the appointment"),
      startTime: z.string().describe("Appointment start time in ISO 8601 format"),
      endTime: z.string().describe("Appointment end time in ISO 8601 format"),
      title: z.string().optional().describe("Appointment title"),
      appointmentStatus: z
        .enum(["new", "confirmed", "cancelled", "showed", "noshow", "invalid"])
        .optional(),
      assignedUserId: z.string().optional().describe("User ID to assign the appointment to"),
    },
    async ({ calendarId, ...rest }) => {
      const data = await client.createAppointment(
        calendarId,
        rest as Record<string, unknown>
      );
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );

  server.tool(
    "ghl_update_appointment",
    "Update an existing GHL appointment",
    {
      appointmentId: z.string().describe("The GHL appointment ID"),
      startTime: z.string().optional().describe("New start time in ISO 8601 format"),
      endTime: z.string().optional().describe("New end time in ISO 8601 format"),
      title: z.string().optional(),
      appointmentStatus: z
        .enum(["new", "confirmed", "cancelled", "showed", "noshow", "invalid"])
        .optional(),
      assignedUserId: z.string().optional(),
    },
    async ({ appointmentId, ...rest }) => {
      const data = await client.updateAppointment(
        appointmentId,
        rest as Record<string, unknown>
      );
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );

  server.tool(
    "ghl_delete_appointment",
    "Delete a GHL appointment by ID",
    { appointmentId: z.string().describe("The GHL appointment ID to delete") },
    async ({ appointmentId }) => {
      const data = await client.deleteAppointment(appointmentId);
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    }
  );
}
