# System Architecture Overview

## Executive Summary
This document outlines the architecture for the **Secure Telehealth Platform**, designed to facilitate secure patient-provider interactions, video consultations, and health data management. The system is architected to be **HIPAA/GDPR-ready** by default, prioritizing data minimization, encryption, and auditability.

## High-Level Architecture

The system follows a modular Monolith or Microservices-ready architecture:

1.  **Frontend (Client Layer)**:
    *   **Technology**: Next.js (React)
    *   **Responsibility**: User Interface, Authentication Handshake, Video Rendering.
    *   **Security**: No sensitive data storage. CSP enabled. All data fetched real-time via authenticated APIs.

2.  **API Gateway / Backend (Service Layer)**:
    *   **Technology**: NestJS (Node.js)
    *   **Responsibility**: Business Logic, Authorization (RBAC), Data Validation, Audit Logging Integration.
    *   **Security**: Centralized Auth Guards, Input Validation (DTOs), Rate Limiting.

3.  **Data Layer**:
    *   **Primary DB**: PostgreSQL (Relational Data - Users, Appointments, Metadata).
    *   **Audit DB**: (Logical Separation) PostgreSQL Table or separate instance for immutable logs.
    *   **Object Storage**: Private S3-compatible storage (Encrypted at rest) for Medical Files/Reports.

4.  **External Services (Integrations)**:
    *   **Video Provider**: Twilio / Zoom / Vonage (Vendor Agnostic Interface).
    *   **Email/SMS**: Transactional provider (e.g., SendGrid/Twilio) - No PHI in notifications.

## Network Topology (Conceptual)

```
[Client Browser] --(HTTPS/TLS 1.3)--> [Load Balancer / WAF]
                                            |
                                            v
                                     [NestJS Backend API]
                                            |
                       +--------------------+---------------------+
                       |                    |                     |
                [PostgreSQL DB]      [Object Storage]      [Audit Log Service]
              (Encrypted Volume)      (Private Bucket)       (Immutable Logs)
```

## Core Security Principles

1.  **Zero Trust Network**: Services verify identity for every request.
2.  **Encryption Everywhere**:
    *   **Transit**: TLS 1.3 only.
    *   **Rest**: Database disk encryption, Object storage server-side encryption.
    *   **Application Level**: Sensitive fields (e.g., SSN) column-level encryption (future state).
3.  **Least Privilege**:
    *   Database users have scoped permissions.
    *   App credentials cannot drop tables.
    *   Signed URLs for file access (expires < 15 mins).

## Technology Stack Justification

*   **NestJS**: Provides strict architectural patterns (Modules, Guards, Interceptors) that enforce security consistency better than Express.js.
*   **Next.js**: SSR allows better control over initial data payload and headers compared to pure SPA.
*   **PostgreSQL**: Robust, ACID compliant, and standard for relational healthcare data.
*   **TypeScript**: Type safety reduces runtime errors and improves maintainability.
