# Changelog

> **In short:** major changes to `@nuxt-layers/authorisation`, newest first. Formal release versions are suspended during development and resume when a release lifecycle is approved; the 1.0.0 entry is a historical record.

## 2026-12-23

- Mapped `message-queue.lifecycle.maintain` (18 names) as a service-only, medium-risk permission for automated Message Queue lifecycle maintenance, and removed the reconciliation note now that Message Queue declares its service permissions as medium.
- Updated the repository foundation tests to check the declared version 5 target manifest; they still described version 4 and failed. Runtime unchanged.
- Added the Message Queue permission registry mapping to the target contract (17 names with caller, risk, effect and assurance). Service callers stay limited to low and medium risk; Message Queue's high rating of its service operations and its automated lifecycle maintenance remain to be reconciled.
- Reconciled target receiving ports and available provider contracts, including Audit target 1; corrected service/guest assurance, opaque source revisions, commit guards, exact HTTP projection and command/cursor integrity binding. Added explicit documentation acceptance traceability and distinguished provider delivery/verification from independent target implementation readiness.

Documentation-only target contract revision (5.0.0-target). No production code, database, runtime package, tests or release changed.

- Reconcile the public contract with AUTHZ-01–13: scoped security domains, explicit deny, strong current authority, bounded grants, immutable intents, external procedure evidence, source events and independent custody, review, recovery, typed operations and guarded HTTP.
- Declare target discovery interfaces, required and conditional dependencies, infrastructure obligations and current toolchain catalogue. Preserve the version 4 baseline as migration evidence.
- Record cross-artefact reconciliation requirements, update common contribution instructions and clarify target implementation and substitute acceptance.

## 2026-12-16

Repository preparation and documentation reconciliation; no change to the runtime, public API, database objects or behaviour.

- New machine-readable declarations: `toolchain.json` (`nuxt-layer-development` profile, recorded from the Development Tools catalogue under ADR-0013) and `infrastructure-requirements.json` (the single owned PostgreSQL store). Both validate against the architecture schemas.
- New `AGENTS.md` holds the repository's machine-assisted development instructions (the central Development Tools template plus repository-specific requirements); `CLAUDE.md` now imports it (`@AGENTS.md`) so the two cannot diverge.
- Shared configuration provisioned from `nuxt-layers-test/development-tools`: `.node-version`, `.npmrc`, `.editorconfig` and `.gitattributes` added, and the sprawling generic `.gitignore` replaced with the central baseline plus a small repository-specific section. `CONTRIBUTING.md` now adopts the central contribution text with repository-specific requirements beneath it.
- `RESOURCES.md` repointed from the former `nuxt-layers/architecture-rules` layout to the current `nuxt-layers/architecture` repository, standards and decisions at a verified commit, adding the approved conceptual design, the infrastructure contract and a *Shared repository resources* provenance section. README and the repository instructions name `nuxt-layers/architecture`.
- `toolchain.json`'s recorded versions are the Development Tools baseline and lead `package.json`, which an authorised `toolchain sync` will reconcile; this is preparation, not an installed upgrade.

## 2026-11-10

- Dependency review has no advisory exceptions left: `simple-git` is no longer installed, so its three accepted advisories and the `@simple-git/argv-parser` override are removed, and the `braces` advisory is no longer reported against the installed version.
- `node-forge` is 1.4.3, which fixes the advisory accepted for 1.4.0; its exception is removed from dependency review and the threat model. Dependabot no longer proposes TypeScript 7 or `h3` 2, which the current Nuxt cannot use.
- **Clock does all date and time work.** Authorisation requires the `Clock` capability (`@nuxt-layers/clock`, a package dependency following `master`) and no longer parses, compares, adds to or formats times itself; `tests/time.test.ts` fails if that returns. The host's `now()` clock port is unchanged.
- **Breaking for hosts:** add `@nuxt-layers/clock` to the host's dependencies and `extends`. The minimums are now Node.js 26.13 (`engines`) and Nuxt 4.6 (peer), and the screens need a browser with native `Temporal`.
- **Breaking:** instants are answered, stored in JSON and published in Clock's canonical form, which leaves a zero fraction out (`2030-01-08T00:00:00Z`, not `…00.000Z`). Compare instants, do not match them as text. Changes already recorded keep their digests.
- **Breaking:** an instant passed to a server function must be RFC 3339 with seconds; looser date strings are `validation-failed`.
- **Breaking for contract importers:** `meetsStepUp` and `refuseApproval` take the session's age in seconds (`authenticationAgeSeconds`) in place of `now`, so the contract does no time arithmetic.
- The screens show dates and times in the zone the host gives Clock (`runtimeConfig.public.clock.timeZone`, `UTC` by default) and name it, the same on the server and in the browser; before, each used its own local zone. An end date is read as the start of that day in that zone.

- **Breaking for hosts:** the package is `@nuxt-layers/authorisation`, in the `nuxt-layers` organisation; it was `@nuxt4-layers/authorisation`. Hosts change their dependency to the Git-backed `master` of the new repository, and their `extends`, `/contracts`, `/presentation` and `/tailwind.css` imports to the new scope. No function, type, endpoint, event, setting, permission, message key or database object is renamed; the role document format identifier is (below).
- **Breaking for operators:** the role document format identifier (`AUTHORISATION_ROLE_DOCUMENT_FORMAT`) is `nuxt-layers.authorisation.roles`. The digest covers it, so a role document exported before this change is refused on import; export it again from the tenant. Nothing stored in the database changes.
- Theme Manager, a development dependency, is `@nuxt-layers/theme-manager` and follows its `master`; the lockfile records the resolved commit.
- Development toolchain (ADR-0013): pnpm 12 through Corepack and Node.js 26.13.0 in CI; `zod` 4.6.7, Nuxt 4.6.3 and Node.js 26 types for development. The supported ranges for hosts (`nuxt ^4.5.0`, Node.js 22 or later) are unchanged.
- New root documents: `CONTRACT.md` (the complete consumer contract, replacing `docs/composition-contract.md`), `RESOURCES.md` (the only place external documents are linked), `PLAN.md` (replacing `docs/roadmap.md`) and `STORAGE-REGISTER.md`.
- Development follows the latest accepted `master` of each dependency; pinning to a tag or commit is no longer advised. Semantic versioning and the freeze of contract version 4 for 1.x are withdrawn until releases resume. Contract changes remain explicit, documented and tested.

## 2026-10-18

- The layer's own tests pass on Windows as well as on Linux and macOS: the paths they compare with import specifiers and routes are written with `/` on every platform (`tests/support/paths.ts`). On Windows the contract, architecture and endpoint tests used to fail, or check nothing.

## 1.0.0 (2026-10-11)

Historical: released as `@nuxt4-layers/authorisation` and tagged `v1.0.0`, with everything in contract version 4.

- Deny-by-default decisions over roles, assignment scopes and grants, with tenant isolation, paused members and step-up requirements by risk.
- Access administration through pending changes with approvals, no self-grant, a transactional outbox, default roles, time-limited assignments, access reviews and role documents.
- Just-in-time elevation of eligible assignments and the visible-scopes query.
- Service identities refused as requesters and approvers; end of life and retention.
- The `/api/authorisation/*` endpoints and the accessible default pages.
