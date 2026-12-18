---
title: "A Practical Checklist for Odoo Version Migrations"
date: "2026-10-05"
excerpt: "What I check before, during and after moving custom modules and data to a new Odoo version."
tags: ["Odoo", "Migrations", "PostgreSQL"]
---

Upgrading Odoo is rarely just "run the upgrade script". Custom modules, data and integrations all need attention. This is the checklist I work through on every migration.

## Before you start

1. **Inventory every custom and third-party module.** Note which ones are still needed. Migrations are the best time to delete dead code.
2. **Take a full database and filestore backup**, and restore it on a staging server.
3. **Read the release notes** for every version you are skipping. Field renames and removed models are the usual surprises.

## During the migration

- Port modules one at a time, starting with the ones that have no custom dependencies.
- Update `__manifest__.py` versions and fix deprecated APIs (for example, old `@api.multi` decorators or legacy JS widgets that now need **OWL**).
- Write **migration scripts** (`migrations/<version>/pre-migrate.py` and `post-migrate.py`) for data that changes shape.
- Re-run the test suite after each module, not only at the end.

## After the migration

- Compare key reports (sales, stock valuation, accounting balances) between the old and new database.
- Check scheduled actions, email templates and integrations: they fail silently.
- Profile slow screens with PostgreSQL's `EXPLAIN ANALYZE`; new versions can change query patterns.

A migration that is *boring* on go-live day is a successful one, and that comes from a careful checklist.
