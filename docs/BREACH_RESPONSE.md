# Breach Response Protocol (Technical)

This document outlines the **technical** steps to take upon detecting a potential breach.

## Phase 1: Identification
**Trigger**: Unusual traffic spike, report from user, or IDS alert.

1.  **Verify**: Confirm it is a security incident, not a bug.
2.  **Severity Assessment**:
    *   Low: Single user account compromise.
    *   High: Database dump, admin account compromise, public exposure of PHI.

## Phase 2: Containment
**Goal**: Stop the bleeding.

1.  **Revoke Sessions**: Invalidate all JWTs or specific user sessions.
    *   *Command*: `UPDATE users SET token_version = token_version + 1 WHERE id = ?`
2.  **Lock Accounts**: Disable compromised accounts.
3.  **Isolate**: If system-wide, take the service offline (Maintenance Mode).
4.  **Block IP**: Update firewall/WAF rules.

## Phase 3: Eradication
**Goal**: Remove the root cause.

1.  **Patch**: Apply security fix for the vulnerability.
2.  **Rotate Credentials**: Change DB passwords, API keys, AWS secrets.

## Phase 4: Recovery
1.  **Restore**: Bring systems back online from clean backups if data corrupted.
2.  **Monitor**: High-alert monitoring for 48 hours.

## Phase 5: Lessons Learned
1.  **Post-Mortem**: Document what happened.
2.  **Update**: Improve `SECURITY_CONTROLS.md` and automated tests.
