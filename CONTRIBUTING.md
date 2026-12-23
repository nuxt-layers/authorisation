# Contributing

Follow the Nuxt Layers development protocol, the architecture document hierarchy and the applicable accepted decisions and standards, identified in [RESOURCES.md](RESOURCES.md). Retrieve the current accepted architecture revision before work.

The owning repository's public contract and approved conceptual design establish its scope. Apply the governing acceptance gates, protected-branch pull request process and owner-authorised verification and release requirements. Do not claim acceptance from incomplete evidence. AI contributions follow the same requirements as human contributions; tests and builds are executed by CI or the owner under the governing protocol.

Report security issues privately through the applicable repository security reporting process. Never commit secrets or private data.

## Repository-specific requirements

Apply [AGENTS.md](AGENTS.md), the approved conceptual design and [CONTRACT.md](CONTRACT.md). Review the threat model before changing server code. Document incompatible changes, migration, provider reconciliation and scope-specific negative acceptance. Never weaken isolation, assurance, evidence, accessibility or verification to obtain a passing check. Preserve current implementation until the authorised implementation phase; documentation-only preparation is not runtime acceptance.

Use a focused branch and pull request against master; maintain signed commits or maintainer-authorised squash merge. Dependency changes require functional justification, current accepted baseline and coherent lockfile/toolchain synchronisation. Do not execute checks without explicit authorisation. Owner/CI verification must cover the contract, independent headless and Nuxt consumers, real PostgreSQL isolation and recovery, and integrated IAM. External references belong in RESOURCES.md.
