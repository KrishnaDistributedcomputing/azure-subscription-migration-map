---
title: Azure Subscription Migration Map
description: Use the interactive migration workspace to plan an Azure source-to-destination subscription move.
ms.date: 2026-12-04
ms.topic: how-to
---

## Overview

The Azure subscription migration map provides a dependency-aware workspace at
`/migration-map`. It helps teams inventory resources, name the source and
destination subscriptions, identify blockers, and track component-level review.

The map is a planning aid. It does not call Azure APIs, move resources, or persist
subscription data. Confirm resource move support and current limitations in the
official Azure documentation before executing a production migration.

## Migration sequence

The workspace organizes migration work into five phases:

1. Assess the inventory and determine move eligibility.
2. Prepare destination governance, access, and networking.
3. Move network, compute, storage, and data resources in dependency order.
4. Validate applications, integrations, identity, DNS, and monitoring.
5. Cut over traffic, restore protection, and optimize destination operations.

Governance and network foundations should be ready before workload waves begin.
Stateful resources require service-specific migration, replication, or restore
procedures where a direct subscription move is unavailable.

## Component coverage

The map contains 35 planning components across six resource families.

### Identity and governance

* Microsoft Entra ID tenant alignment
* Azure role-based access control assignments
* Azure Policy definitions, initiatives, and exemptions
* Resource locks
* Tags and naming standards

### Network foundation

* Virtual networks, subnets, and peering
* Network security groups and route tables
* Public IP addresses
* Private DNS zones and links
* VPN Gateway and ExpressRoute connectivity
* Azure Load Balancer, Application Gateway, and Front Door

### Compute

* Virtual machines, disks, network interfaces, and availability sets
* Virtual Machine Scale Sets
* Azure Kubernetes Service
* Azure Container Instances
* Azure Compute Gallery

### Data and storage

* Storage accounts and data services
* Managed disks and snapshots
* Azure SQL servers, databases, and elastic pools
* Azure Cosmos DB
* Azure Key Vault
* Recovery Services vaults and backup policies

### Applications and integration

* Azure App Service plans, apps, slots, and certificates
* Azure Functions and bindings
* Azure API Management
* Azure Service Bus
* Azure Event Grid and Event Hubs
* Azure Logic Apps
* Azure Container Registry

### Security and operations

* Microsoft Defender for Cloud
* Log Analytics workspaces
* Azure Monitor alerts, action groups, and workbooks
* Azure Automation accounts
* Budgets and cost alerts
* Azure DevOps service connections and pipelines

## Status model

Each component has one of three planning states:

| Status | Meaning |
|--------|---------|
| Ready | The component has a defined destination action and no listed planning blocker. |
| Review | The move depends on configuration, service support, or destination validation. |
| Blocked | The component requires a re-deployment, data transfer, external coordination, or credential update before cutover. |

Statuses are initial planning guidance, not an automated assessment of an Azure
environment.

## Interactive controls

You can:

* Rename the source and destination subscriptions directly in the route cards
* Filter the map by resource family
* Search component names, descriptions, and destination actions
* Filter by readiness status
* Mark components as checked during the current browser session
* Review aggregate ready, review, and blocked counts

Edits and check marks are held in React state and reset when the page reloads.

## Implementation changes

The migration workspace adds three focused files:

* `src/app/migration-map/page.tsx` defines route metadata and renders the workspace
* `src/app/migration-map/migration-map.css` provides the responsive visual system
* `src/components/migration-map.tsx` contains the component inventory, filters,
  readiness summary, subscription labels, and checklist interactions

No existing application routes, database schemas, dependencies, or environment
variables were changed. The implementation uses the existing Next.js, React,
Lucide, DM Sans, and Manrope packages.

## Run locally

Install dependencies and start the project server:

```powershell
npm install
node serve.mjs
```

Open `http://localhost:3000/migration-map`.

Validate the implementation with:

```powershell
npm run typecheck
npx eslint "src\components\migration-map.tsx" "src\app\migration-map\page.tsx"
```

## Production migration checklist

Before moving resources:

* Export a complete Azure Resource Graph inventory and dependency report.
* Confirm source and destination tenants, regions, quotas, policies, and providers.
* Check each resource type against current Azure move-support documentation.
* Record resource IDs referenced by applications, automation, alerts, and pipelines.
* Test backups and rollback procedures before changing production resources.
* Schedule service-specific downtime and stakeholder communications.
* Validate security controls, private connectivity, DNS, monitoring, and backups
  after every workload wave.
* Keep the source environment until acceptance tests and rollback windows close.

> [!IMPORTANT]
> Resource IDs can change during subscription moves or re-deployments. Update every
> dependent configuration and verify authorization at the destination.
