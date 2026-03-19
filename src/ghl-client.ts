const GHL_BASE_URL = "https://services.leadconnectorhq.com";

export class GHLClient {
  private apiKey: string;
  private locationId?: string;

  constructor(apiKey: string, locationId?: string) {
    this.apiKey = apiKey;
    this.locationId = locationId;
  }

  private async request<T>(
    method: string,
    path: string,
    body?: unknown,
    params?: Record<string, string>
  ): Promise<T> {
    const url = new URL(`${GHL_BASE_URL}${path}`);
    if (params) {
      for (const [key, value] of Object.entries(params)) {
        url.searchParams.set(key, value);
      }
    }

    const response = await fetch(url.toString(), {
      method,
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        "Content-Type": "application/json",
        Version: "2021-07-28",
      },
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`GHL API error ${response.status}: ${errorText}`);
    }

    return response.json() as Promise<T>;
  }

  // ── Contacts ──────────────────────────────────────────────────────────────

  getContact(contactId: string) {
    return this.request<unknown>("GET", `/contacts/${contactId}`);
  }

  searchContacts(query: string, locationId?: string) {
    const locId = locationId ?? this.locationId;
    if (!locId) throw new Error("locationId is required for searchContacts");
    return this.request<unknown>("GET", "/contacts/search", undefined, {
      locationId: locId,
      query,
    });
  }

  createContact(data: Record<string, unknown>, locationId?: string) {
    const locId = locationId ?? this.locationId;
    if (!locId) throw new Error("locationId is required for createContact");
    return this.request<unknown>("POST", "/contacts", { ...data, locationId: locId });
  }

  updateContact(contactId: string, data: Record<string, unknown>) {
    return this.request<unknown>("PUT", `/contacts/${contactId}`, data);
  }

  deleteContact(contactId: string) {
    return this.request<unknown>("DELETE", `/contacts/${contactId}`);
  }

  addContactTags(contactId: string, tags: string[]) {
    return this.request<unknown>("POST", `/contacts/${contactId}/tags`, { tags });
  }

  removeContactTags(contactId: string, tags: string[]) {
    return this.request<unknown>("DELETE", `/contacts/${contactId}/tags`, { tags });
  }

  addContactNote(contactId: string, body: string, userId?: string) {
    return this.request<unknown>("POST", `/contacts/${contactId}/notes`, {
      body,
      userId,
    });
  }

  getContactNotes(contactId: string) {
    return this.request<unknown>("GET", `/contacts/${contactId}/notes`);
  }

  getContactAppointments(contactId: string) {
    return this.request<unknown>("GET", `/contacts/${contactId}/appointments`);
  }

  // ── Opportunities ─────────────────────────────────────────────────────────

  getOpportunity(opportunityId: string) {
    return this.request<unknown>("GET", `/opportunities/${opportunityId}`);
  }

  searchOpportunities(params: Record<string, string>) {
    return this.request<unknown>("GET", "/opportunities/search", undefined, params);
  }

  createOpportunity(data: Record<string, unknown>) {
    return this.request<unknown>("POST", "/opportunities", data);
  }

  updateOpportunity(opportunityId: string, data: Record<string, unknown>) {
    return this.request<unknown>("PUT", `/opportunities/${opportunityId}`, data);
  }

  deleteOpportunity(opportunityId: string) {
    return this.request<unknown>("DELETE", `/opportunities/${opportunityId}`);
  }

  updateOpportunityStatus(opportunityId: string, status: string) {
    return this.request<unknown>("PUT", `/opportunities/${opportunityId}/status`, {
      status,
    });
  }

  // ── Conversations ─────────────────────────────────────────────────────────

  getConversation(conversationId: string) {
    return this.request<unknown>("GET", `/conversations/${conversationId}`);
  }

  searchConversations(params: Record<string, string>) {
    return this.request<unknown>("GET", "/conversations/search", undefined, params);
  }

  createConversation(data: Record<string, unknown>) {
    return this.request<unknown>("POST", "/conversations", data);
  }

  getMessages(conversationId: string) {
    return this.request<unknown>(
      "GET",
      `/conversations/${conversationId}/messages`
    );
  }

  sendMessage(conversationId: string, data: Record<string, unknown>) {
    return this.request<unknown>(
      "POST",
      `/conversations/${conversationId}/messages`,
      data
    );
  }

  // ── Calendars ─────────────────────────────────────────────────────────────

  getCalendars(locationId?: string) {
    const locId = locationId ?? this.locationId;
    if (!locId) throw new Error("locationId is required for getCalendars");
    return this.request<unknown>("GET", "/calendars", undefined, {
      locationId: locId,
    });
  }

  getCalendar(calendarId: string) {
    return this.request<unknown>("GET", `/calendars/${calendarId}`);
  }

  getAppointments(calendarId: string, params?: Record<string, string>) {
    return this.request<unknown>(
      "GET",
      `/calendars/${calendarId}/appointments`,
      undefined,
      params
    );
  }

  getAppointment(appointmentId: string) {
    return this.request<unknown>(
      "GET",
      `/calendars/appointments/${appointmentId}`
    );
  }

  createAppointment(calendarId: string, data: Record<string, unknown>) {
    return this.request<unknown>(
      "POST",
      `/calendars/${calendarId}/appointments`,
      data
    );
  }

  updateAppointment(appointmentId: string, data: Record<string, unknown>) {
    return this.request<unknown>(
      "PUT",
      `/calendars/appointments/${appointmentId}`,
      data
    );
  }

  deleteAppointment(appointmentId: string) {
    return this.request<unknown>(
      "DELETE",
      `/calendars/appointments/${appointmentId}`
    );
  }

  // ── Locations ─────────────────────────────────────────────────────────────

  getLocation(locationId: string) {
    return this.request<unknown>("GET", `/locations/${locationId}`);
  }

  searchLocations(params: Record<string, string>) {
    return this.request<unknown>("GET", "/locations/search", undefined, params);
  }

  getLocationCustomFields(locationId: string) {
    return this.request<unknown>("GET", `/locations/${locationId}/customFields`);
  }

  getLocationCustomValues(locationId: string) {
    return this.request<unknown>("GET", `/locations/${locationId}/customValues`);
  }

  // ── Pipelines ─────────────────────────────────────────────────────────────

  getPipelines(locationId?: string) {
    const locId = locationId ?? this.locationId;
    if (!locId) throw new Error("locationId is required for getPipelines");
    return this.request<unknown>("GET", "/opportunities/pipelines", undefined, {
      locationId: locId,
    });
  }
}
