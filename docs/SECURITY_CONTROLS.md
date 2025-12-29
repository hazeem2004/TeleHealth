# Security Controls & Compliance Checklist

This document maps system features to security controls required for HIPAA/GDPR readiness.

## 1. Access Control
- [ ] **Unique User Identification**: Every user has a unique ID (UUID).
- [ ] **Emergency Access**: "Break Glass" procedure (TBD).
- [ ] **Automatic Logoff**: Session timeout after 15 minutes of inactivity.
- [ ] **Encryption & Decryption**: Data is encrypted before being stored (DB Volume Encryption).

## 2. Audit Controls
- [ ] **Audit Logging**: Centralized service logs all PHI access.
- [ ] **Integrity**: Logs are stored in an append-only structure.

## 3. Integrity
- [ ] **Mechanism to Authenticate Electronic Protected Health Information (ePHI)**: Hashing/Signing of critical records.

## 4. Person or Entity Authentication
- [ ] **MFA**: Required for Providers and Admins.
- [ ] **Password Complexity**: Min 12 chars, mixed case, special chars (NIST guidelines).

## 5. Transmission Security
- [ ] **Integrity Controls**: TLS 1.3 ensures data isn't modified in transit.
- [ ] **Encryption**: All external traffic via HTTPS. Internal traffic (Service-to-Service) also encrypted or strictly VPC isolated.

## 6. Vulnerability Management
- [ ] **Regular Scanning**: `npm audit` in CI/CD.
- [ ] **Penetration Testing**: (External requirement).
- [ ] **Input Validation**: Global pipes for DTO validation to prevent SQLi/XSS.
