# Roles & Permissions Matrix (RBAC)

The system implements Role-Based Access Control (RBAC). A user may hold multiple roles, but typically falls into one primary category.

## Roles

| Role Key | Description | Scope |
| :--- | :--- | :--- |
| `PATIENT` | A registered patient seeking care. | Own data only. |
| `PROVIDER` | A doctor, nurse, or therapist. | Assigned patients + General pool (context dependent). |
| `ADMIN` | Clinic administrator / IT staff. | System configuration, User management. **NO PHI ACCESS** by default (Privacy preservation). |

## Permission Matrix

| Feature / Action | PATIENT | PROVIDER | ADMIN | Notes |
| :--- | :---: | :---: | :---: | :--- |
| **Auth** | | | | |
| Login / Logout | ✅ | ✅ | ✅ | |
| Reset Password | ✅ | ✅ | ✅ | |
| **Appointments** | | | | |
| View Own Schedule | ✅ | ✅ | ❌ | |
| Book Appointment | ✅ | ❌ | ✅ | Admin can book on behalf. |
| Cancel Appointment | ✅ | ✅ | ✅ | |
| **Records & Notes** | | | | |
| View Patient Record | ✅ (Own) | ✅ (Assigned) | ❌ | Admins manage users, not health data. |
| Create Clinical Note | ❌ | ✅ | ❌ | |
| Upload Document | ✅ | ✅ | ❌ | |
| **Telehealth** | | | | |
| Join Video Room | ✅ (Own) | ✅ (Assigned) | ❌ | Access restricted to scheduled time. |
| **Administration** | | | | |
| Create User | ❌ | ❌ | ✅ | |
| View Audit Logs | ❌ | ✅ (Limited) | ✅ | Provider sees access to their patients; Admin sees system logs. |
| System Config | ❌ | ❌ | ✅ | |

## Implementation Notes

*   **Decorators**: Use `@Roles('ADMIN')` or `@Permissions('read:patient')` in NestJS.
*   **Ownership Check**: For Patients, a global guard checks `request.user.id === resource.patientId`.
*   **Break-Glass**: In emergencies, specific "Break Glass" protocols (audited heavily) may allow Admins or non-assigned Providers to access records (Future Scope).
