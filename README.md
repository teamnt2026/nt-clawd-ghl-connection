# NT Claude ↔ GHL MCP Connection

An MCP (Model Context Protocol) server that connects Claude to the [GoHighLevel](https://www.gohighlevel.com/) CRM API.

## Tools Available

### Contacts
| Tool | Description |
|------|-------------|
| `ghl_get_contact` | Get a contact by ID |
| `ghl_search_contacts` | Search contacts by name, email, phone, etc. |
| `ghl_create_contact` | Create a new contact |
| `ghl_update_contact` | Update an existing contact |
| `ghl_delete_contact` | Delete a contact |
| `ghl_add_contact_tags` | Add tags to a contact |
| `ghl_remove_contact_tags` | Remove tags from a contact |
| `ghl_add_contact_note` | Add a note to a contact |
| `ghl_get_contact_notes` | Get all notes for a contact |
| `ghl_get_contact_appointments` | Get all appointments for a contact |

### Opportunities
| Tool | Description |
|------|-------------|
| `ghl_get_opportunity` | Get an opportunity by ID |
| `ghl_search_opportunities` | Search/filter opportunities |
| `ghl_create_opportunity` | Create a new opportunity |
| `ghl_update_opportunity` | Update an opportunity |
| `ghl_delete_opportunity` | Delete an opportunity |
| `ghl_update_opportunity_status` | Change opportunity status |
| `ghl_get_pipelines` | List all pipelines |

### Conversations & Messaging
| Tool | Description |
|------|-------------|
| `ghl_get_conversation` | Get a conversation by ID |
| `ghl_search_conversations` | Search/filter conversations |
| `ghl_create_conversation` | Create a new conversation |
| `ghl_get_messages` | Get messages in a conversation |
| `ghl_send_message` | Send a message (SMS, Email, WhatsApp, etc.) |

### Calendars & Appointments
| Tool | Description |
|------|-------------|
| `ghl_get_calendars` | List all calendars |
| `ghl_get_calendar` | Get a calendar by ID |
| `ghl_get_appointments` | Get appointments for a calendar |
| `ghl_get_appointment` | Get a specific appointment |
| `ghl_create_appointment` | Create a new appointment |
| `ghl_update_appointment` | Update an appointment |
| `ghl_delete_appointment` | Delete an appointment |

### Locations
| Tool | Description |
|------|-------------|
| `ghl_get_location` | Get a location (sub-account) by ID |
| `ghl_search_locations` | Search locations under an agency |
| `ghl_get_location_custom_fields` | Get custom fields for a location |
| `ghl_get_location_custom_values` | Get custom values for a location |

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env` and fill in your GHL credentials:

```bash
cp .env.example .env
```

- **`GHL_API_KEY`** — Your Private Integration Token from GHL Settings > Integrations > API Keys
- **`GHL_LOCATION_ID`** *(optional)* — Default sub-account ID (many tools accept it per-call too)

### 3. Build

```bash
npm run build
```

### 4. Configure Claude Desktop

Add to your `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "ghl": {
      "command": "node",
      "args": ["/absolute/path/to/nt-clawd-ghl-connection/dist/index.js"],
      "env": {
        "GHL_API_KEY": "your_token_here",
        "GHL_LOCATION_ID": "your_location_id_here"
      }
    }
  }
}
```

### 5. Configure Claude Code (CLI)

```bash
claude mcp add ghl node /absolute/path/to/nt-clawd-ghl-connection/dist/index.js \
  --env GHL_API_KEY=your_token_here \
  --env GHL_LOCATION_ID=your_location_id_here
```

Or add to `.mcp.json` in your project:

```json
{
  "mcpServers": {
    "ghl": {
      "command": "node",
      "args": ["./dist/index.js"],
      "env": {
        "GHL_API_KEY": "your_token_here",
        "GHL_LOCATION_ID": "your_location_id_here"
      }
    }
  }
}
```

## Development

```bash
# Run directly with tsx (no build needed)
GHL_API_KEY=xxx GHL_LOCATION_ID=yyy npm run dev
```

## Authentication

Uses GHL's **Private Integration Token** (Bearer token) scoped to either:
- **Sub-Account** (Location-Access) — for single sub-account operations
- **Agency** (Agency-Access) — for multi-location operations

Get your token at: GHL → Settings → Integrations → Private Integrations → API Keys
