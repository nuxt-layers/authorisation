# Contributing

Follow the Nuxt Layers development protocol, the architecture document hierarchy and the applicable accepted decisions and standards, identified in [RESOURCES.md](RESOURCES.md). Retrieve the current accepted architecture revision before work.

The owning repository's public contract and approved conceptual design establish its scope. Apply the governing acceptance gates, protected-branch pull request process and owner-authorised verification and release requirements. Do not claim acceptance from incomplete evidence. AI contributions follow the same requirements as human contributions; tests and builds are executed by CI or the owner under the governing protocol.

Report security issues privately through the applicable repository security reporting process. Never commit secrets or private data.

## Repository-specific requirements

This layer decides who may do what, so changes are reviewed with security first. Read [AGENTS.md](AGENTS.md) for the repository rules and [docs/threat-model.md](docs/threat-model.md) before changing server code.

- Branch from `master`, make a focused change with tests, and open a pull request. A change to the decision engine needs a negative test showing what it must still refuse; never weaken an axe, contrast or isolation assertion to get a check green.
- `pnpm check` (`nuxt typecheck` + `vitest run`) must pass; the database and browser suites need `AUTHORISATION_TEST_DATABASE_URL`. CI runs the same checks on every pull request, and merging needs a code owner's review.
- Commits to `master` must be signed (SSH or GPG), or a maintainer squash-merges so GitHub signs the merge commit.
- Add a dependency only when necessary and say why in the pull request. New dependencies must be maintained, MIT-compatible and free of install scripts. Another layer is a Git-backed dependency following its latest accepted `master` (ADR-0008), never a tag or commit pin; refresh and commit `pnpm-lock.yaml` when that `master` advances. Toolchain versions follow Development Tools' catalogue and change through `toolchain sync`, not by hand.
- A change to the public interface updates [CONTRACT.md](CONTRACT.md) in the same pull request. External documents are linked only from [RESOURCES.md](RESOURCES.md); plans and status live only in [PLAN.md](PLAN.md). British spelling throughout.
