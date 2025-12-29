# Data Flow & Security Analysis

This document traces the lifecycle of sensitive data (PHI) through the system to ensure compliance and security.

## 1. Authentication Flow
*   **User** enters credentials.
*   **Frontend** sends `POST /auth/login` (HTTPS).
*   **Backend** verifies hash (Argon2id).
*   **Success**: Returns `HttpOnly; Secure; SameSite=Strict` cookie containing a JWT (or Session ID).
*   **MFA (If enabled)**: Temporary token issued; requires second factor to exchange for full session cookie.

## 2. Patient Appointment Booking
1.  **Patient** selects provider and time slot.
2.  **Frontend** sends `POST /appointments`.
3.  **Backend**:
    *   Validates input.
    *   Checks provider availability.
    *   **Writes to DB**: Creates appointment record.
    *   **Audit**: Logs "Patient [ID] booked appointment with Provider [ID]".
4.  **Notification**: Sends generic email ("You have a new secure message/appointment") - **NO PHI IN EMAIL**.

## 3. Video Consultation
1.  **User** (Patient or Provider) clicks "Join Room".
2.  **Backend**:
    *   Verifies user identity.
    *   Verifies appointment time window (Access allowed only during slot +/- buffer).
    *   Generates short-lived Video Token (e.g., Twilio Access Token).
3.  **Client**: Connects directly to Video Provider using Token.
    *   **Note**: Video stream is End-to-End Encrypted (E2EE) where supported by vendor, or encrypted in transit via DTLS/SRTP.
    *   **No Recording** enabled by default to minimize liability.

## 4. Medical File Upload
1.  **Provider** selects file to upload.
2.  **Frontend** requests presigned URL from `GET /files/upload-url`.
3.  **Backend**:
    *   Checks permissions.
    *   Generates S3 Presigned URL (PUT, expires 5 min).
    *   Returns URL.
4.  **Frontend**: Uploads file directly to Object Storage (bypassing backend bottleneck, but logs the intent).
5.  **Trigger**: Object Storage triggers webhook to Backend -> "File Uploaded".
6.  **Backend**:
    *   Updates Patient Record with file metadata.
    *   **Audit**: Logs "Provider [ID] uploaded file for Patient [ID]".

## 5. Viewing Medical Records
1.  **Provider** requests `GET /patients/:id/records`.
2.  **Backend**:
    *   **Guard**: Is User a Provider? Is Patient assigned to Provider?
    *   Fetches metadata from DB.
    *   Generates short-lived Presigned URLs (GET, expires 15 min) for any attachments.
    *   **Audit**: Logs "Provider [ID] accessed records of Patient [ID]".
3.  **Frontend**: Renders data; Images loaded via signed URLs.
    *   **Constraint**: Browser cache headers set to `no-store` for sensitive JSON responses.
