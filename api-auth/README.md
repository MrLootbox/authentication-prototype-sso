# Passport-SAML Authentication Prototype (Node.js + TypeScript)

This repository contains a **minimal, opinionated prototype** for implementing **SAML-based authentication** using **Node.js, TypeScript, Express, and Passport-SAML**.

The purpose of this project is **not** to be a full-featured production system, but a **clean baseline** that can be used to:

- Validate SAML integrations with an external Identity Provider (IdP)
- Debug proxy / load balancer behavior (ALB, headers, TLS termination)
- Serve as a reference implementation before integrating SAML into a larger system

---

## ✨ What This Project Is

- A **small, isolated authentication service**
- Uses **Passport-SAML** for SSO
- Uses **Express sessions** (in-memory, for prototype only)
- Designed to run:
  - Locally
  - On EC2 behind an **Application Load Balancer (ALB)**
- No Nginx or additional reverse proxies required

---

## 🚫 What This Project Is Not

- ❌ A production-ready auth system
- ❌ A complete user management solution
- ❌ A secure session store setup (Redis, DB, etc.)
- ❌ A UI framework or frontend application

This is intentionally kept simple.

---

## 🧱 Architecture Overview

