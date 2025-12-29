# Audit Logging Strategy

Audit logs are the primary defense for regulatory compliance. They must answer: **"Who did what to whose data, when, and from where?"**

## Log Structure (JSON)

```json
{
  "id": "uuid-v4",
  "timestamp": "ISO-8601",
  "actor": {
    "id": "user-uuid",
    "role": "PROVIDER",
    "ip_address": "192.168.1.1",
    "user_agent": "Mozilla/5.0..."
  },
  "action": "READ_PATIENT_RECORD",
  "resource": {
    "type": "PATIENT_FILE",
    "id": "resource-uuid"
  },
  "outcome": "SUCCESS",
  "metadata": {
    "file_name": "lab_results.pdf" // NO PHI HERE
  }
}
```

## Critical events to Log

1.  **Authentication**: Login success/failure, Logout, Password change.
2.  **Patient Data Access**: Viewing a profile, opening a clinical note, downloading a file.
3.  **Administrative Actions**: Changing user roles, resetting passwords.
4.  **System Events**: Startup, Shutdown, DB connection failures.

## Storage & Retention

*   **Hot Storage**: Recent logs (30-90 days) in PostgreSQL for Admin Dashboard.
*   **Cold Storage**: Archived to immutable Object Storage (WORM - Write Once Read Many) or dedicated Log Service (e.g., CloudWatch, Datadog) for 6 years (HIPAA standard).

## Anti-Tamper Mechanisms

*   Logs should be written to a table that the standard application DB user has `INSERT` only access to (no `UPDATE` or `DELETE`).
*   Ideally, use a separate service/DB credential for logging.
