# Authorisation — Consumer Contract

| Item | Status |
|---|---|
| Artefact | `@nuxt-layers/authorisation`, Foundation IAM capability |
| Target contract | **5.0.0-target** (discovery compatibility version 5); approved conceptual design AUTHZ-01–13 |
| Existing implementation | Version 4 development API exists at the baseline identified in RESOURCES.md. Version 5 is not implemented, released or accepted. No runtime change is made by this preparation. Do not deploy or assert compatibility on the basis of this document. |
| Authority | This is the complete target consumer contract. The previous root contract remains available at its immutable baseline (RESOURCES.md) for migration evidence, not as an alternative target. |

### Purpose and ownership

Authorisation is an independently consumable Foundation capability in the IAM suite. It serves protected application and installation services, resource owners, tenant and group administrators, security reviewers and people managing their own access. Its core is a server-side, framework-independent service with durable state; optional Nuxt administration views use its public interfaces. It supports local policy without a third-party decision engine.

It owns the permission catalogue and access semantics; role definitions, assignments and default roles; resource-specific grants and bounded delegation; eligible and active elevation; access-control settings; requested and committed access changes; effective access explanations and review records; and its own committed events and operational state. Domain owners declare the meaning and risk of their permissions and verify their resource facts. Authorisation does not own organisational policy, procedural approval state or protected domain data.

| Responsibility outside the artefact | Owner |
|---|---|
| Accounts, groups, group and tenant trees, direct memberships, standing, digital ownership and recovery eligibility | Identity |
| Credentials, sessions, current authentication, guest assertions, step-up and reauthentication | Authentication |
| Descriptive personal information and its contextual disclosure | Profile |
| IAM assembly, cross-member lifecycle coordination and adapters | IAM Integration |
| Governed policy custody, evaluation, precedence and procedural requirements | Policy; account or organisation remains the legitimate policy authority |
| Procedure definitions, participants, approvals, waiting, escalation, cancellation and completion | Workflow |
| Resource existence, ownership, status, action semantics, business constraints and operation outcome | Resource-owning artefact |
| Legal duties, privacy restrictions, consent, rights and holds | Legal Compliance and Privacy within their respective authority |
| Commercial entitlements and provisioning | Subscription and the responsible commercial and resource owners |
| Infrastructure identity, provisioning and technical recovery; installation orchestration | Infrastructure operator; host for installation coordination |
| Independent accountable evidence; technical diagnostics; transport and scheduled execution | Audit; Logging; Message Queue; Scheduler |
| Reusable discovery, reporting and notices | Designated Search, Reporting and Notifications owners |

Apply the Identity and Access Standard, Installation Architecture, Security Standard, Privacy Standard, Information architecture, Capability, Engineering, Composition and Presentation Standards and ADR-0002, 0003, 0005, 0006, 0007, 0008, 0009, 0010, 0011, 0012, 0016, 0017, 0018, 0019, 0020 and 0022. The requirements below implement the approved AUTHZ-01–13 directions subject to those governing decisions. This contract specifies the intended public behaviour.


## Install

Target dependency: `"@nuxt-layers/authorisation": "github:nuxt-layers/authorisation#master"` following ADR-0008 after acceptance. During candidate verification select the exact candidate revision. The host owns Nuxt/Vue where used. The core is independent of Nuxt; no package installation scripts; selected development toolchain is recorded in toolchain.json. Existing package exports remain migration inputs, not proof of target availability.

| Entry point | Target exports |
|---|---|
| `@nuxt-layers/authorisation/core` | `composeAuthorisation`, callable service and lifecycle types |
| `@nuxt-layers/authorisation/contracts` | All named serialisable value types and strict runtime schemas named `<Type>Schema`, error definitions, permission and event declarations; no schema for callable functions or opaque runtime handles |
| `@nuxt-layers/authorisation` | Optional Nuxt layer; selected by host `extends` |
| `@nuxt-layers/authorisation/capability` | Capability declaration |
| `@nuxt-layers/authorisation/presentation` | Optional component/locale resources specified below |
| `@nuxt-layers/authorisation/tailwind.css` | Optional presentation source registration |

No private imports. Independent headless example (host already owns qualified providers and deployment resources; no hand-written stores, permissions or relays):

```ts
import { composeAuthorisation } from '@nuxt-layers/authorisation/core'
const access = await composeAuthorisation({
  installationId, database, authority, sources, clock, identifiers, integrity, errors,
  declarations, settings, security, presentation: { enabled: false },
})
// host supplies its independently qualified caller and source descriptor
const decision = await access.service.authorise({ caller, resource, permission, context, purpose, correlationId })
if (decision.ok && decision.value.outcome === 'allow') {
  // resource owner still enforces its own invariants and current revision.
}
```

For Nuxt, extend the package once and pass the same options to the single composition operation in a Nitro bootstrap; bind its qualified HTTP resolver and register its routes, tasks and optional contributions through the returned binding. Do not repeat registration or map host policy into an internal approval engine. Disabling HTTP/presentation does not disable core. The actual independent consumer and Nuxt adapter must demonstrate the ADR-0012 ceiling of 50 capability-specific lines each.

## Settings

Settings are versioned under authorisation.*, validated by Authorisation and contributed to Configuration when selected. Platform non-negotiable floors precede narrower installation/tenant/group security settings; a narrower setting may only tighten a security bound. Governed organisational procedural policies are not Configuration settings. Resolve effective revisions and applicability before activation; invalid updates leave prior valid configuration in place only while still current, otherwise restrict affected operations. Sensitive changes require P.policy:manage, exact scope, critical assurance and applicable procedure/evidence; configuration owners govern custody without acquiring access semantics.

| Setting | Type / default | Scope / constraints | Authority and activation |
|---|---|---|---|
| assurance.low, .medium, .high, .critical | Structured requirement; Context and decision rules defaults | Installation/tenant, monotonic risk; high AAL2, critical phishing-resistant AAL2 and ≤900 s by default; no weakening architectural floors | Validated version, effective on activation |
| directory.maxStalenessSeconds | Integer 30 | 0..30, lower for narrower scope; strong overrides | Security manager; immediate |
| grants.externalEnabled | Boolean false | Installation and explicit target tenant; both must allow | Critical, enabling does not create or expand an existing grant |
| grants.defaultDays / .maxDays / .externalMaxHours / .delegationDepth | 7/30/24/3 | Positive, never exceed published limits | Tightening immediately limits effective access |
| roles.personalGroupRole | Protected owner or null; owner | Personal scope; no third-party access | Installation security policy, no transfer |
| group.defaultMemberRole / .defaultGuestRole / .reviewIntervalDays | member/viewer/90 | Group, role or null, review 1..3650 or qualified null | P.group-access:manage; new membership defaults |
| retention.outboxDays / .changeDays / .receiptDays / .backupMaxDays | 30/730/30/90 | Installation/tenant; lawful qualified retention, holds and outstanding evidence override deletion; receipt minimum 30 | Authorised retention authority; never resurrect |
| limits.managementPerMinute / .decisionsPerMinute / .decisionDeadlineMs / .managementDeadlineMs | 60/600/2000/5000 | Installation capacity; positive, deadline cannot extend authority validity | Scoped operations configuration, staged activation |
| maintenance.intervalSeconds / .batchLimit | 300/500 | 60..300, 1..5000; expiry independent | Operations configuration, safe overlap |
| http.baseOrigin | Required absolute approved HTTPS origin for HTTP; none in headless | Installation; no wildcard; explicit local development exception | Host deployment; absent disables write routes |
| presentation.enabled / .pagesEnabled / .paths | true/true/default routes Screens | Host; absolute paths retain parameters; no route collision | Build/activation, validated |
| presentation.signInRoute / .locale | /sign-in / en-GB | Approved route, BCP 47 locale; Clock supplies zone/hour cycle | Host/viewer preference; presentation only |

No secret values in these settings; scoped connections and service credentials are supplied through host secret management. Data-owner schema binding defaults to authorisation, validated server identifier; deployment-specific override must preserve owner isolation and migration history.

HTTP is enabled only if selected and a trusted resolver supplied; headless is the core default; the native layer defaults to presentation enabled when selected. Environment binding for base origin is `NUXT_AUTHORISATION_BASE_URL`, public locale `NUXT_PUBLIC_AUTHORISATION_LOCALE`; no other environment variable is required by the core.

## Host passes

The following structural ports are **Authorisation-owned receiving boundaries**, not assertions that another owner already exports these signatures. Bind only from independently established source authority. Generic trusted source bindings return explicit current, absent or unavailable results; absence means authoritative absence, not a provider error. No caller-supplied credentials or unverified facts in decisions. The composition operation validates all required ports and selected features, catalogue and effective setting revisions before readiness. The host owns provider lifetime and connections; no package-level IAM dependency cycle.

### Dependencies and composition (AUTHZ-01, 02, 10)

Use one documented typed composition operation with declarative registration and lifecycle, in-process core and optional Nuxt layer/presentation. No foundational IAM member imports another member; IAM Integration supplies source bindings and coordinates lifecycle, not owner-specific permission logic. Apply ADR-0012 and ADR-0016; actual dependency graph must remain acyclic. The composition operation takes provider-neutral resources, trusted context/source ports, registered permission contributions, qualified settings and optional surfaces; validates all selected providers, schemas and revisions before activation. No host implementation of role synchronisation, maintenance rules, grant checks or policy interpretation. Independent consumption must fit the applicable 50-line capability-specific integration ceiling.

| Dependency or contribution | Public contract / resource | Required or optional / applicability | Inputs, outputs and behaviour when unavailable or failing |
|---|---|---|---|
| Identity | standing-query, directory-query, governance-facts | Required for protected identities and scope | Strong/bounded facts, direct membership, verified group/tenant and digital ownership; no protected mutation callback or policy/approval ownership; missing refuses |
| Clock | current-time and canonical temporal semantics | Required | Trusted instant, validation and elapsed comparison; unknown time refuses time-dependent decisions/changes; no uncontrolled fallback |
| Authentication / caller owner | Independently established assertion | Required for authenticated/guest mode; public mode explicit | Verified caller/session/assurance supplied to decision, no call back to Authentication or IAM; invalid/unknown refuses |
| Domain resource owners | Trusted descriptor and current revision | Required per protected decision | Minimal verified resource metadata, access constraints and facts, no general private data access; absence refuses |
| PostgreSQL-compatible persistence | Scoped transactional owner resource | Required | Durable state, migrations, atomic outbox and receipts, scoped reads and restore; unavailable refuses, no in-memory substitute |
| Error Normalisation | Canonical schema-1 catalogue and normaliseError | Required | Source-owned definitions, safe result projection; invalid catalogue prevents readiness, generic safe fallback |
| Approved UUID and Cryptographic owners | Stable identifiers and versioned integrity/digest profiles | Required where generating owned IDs/digests/cursors | Use published independent value contracts for UUID generation, content digests, profile eligibility and authenticated encryption of cursors; unavailable required integrity operation refuses, no custom protocol |
| Configuration | Declared settings and effective values/provenance | Optional for governed settings; secure validated baseline otherwise | Host supplies current authorised revision; no synchronous reciprocal protected settings query. Missing required applicable setting refuses; no weakening fallback |
| Policy / Workflow | Independent qualified policy evaluation and completion evidence | Conditional, where applicable policy/required procedure | Policy manages and evaluates rule data; Workflow owns execution and completion. Supplied independently verifiable current evidence as public operations; no reciprocal runtime callback or hidden dependency. Unknown applicability or missing required completion refuses |
| Audit | Registered independent source evidence intake and receipts | Required for mandatory custody modes; ordinary decisions do not synchronously depend on Audit reads | Qualified source producer evidence, independent receipts; apply event catalogue. No recursive protected evidence-view dependency |
| Logging / Observability | Sanitised source diagnostics and health metrics | Optional | Bounded emission/health, absence observable; never permit or evidence proof |
| Message Queue / Scheduler | Scoped committed event handoff / execution trigger | Optional transport and scheduling | Durable source outbox and owned maintenance continue through documented equivalent mechanism; absence never changes expiry or revocation |
| Privacy / Legal Compliance | Qualified disclosure, retention, holds, legal constraints | Conditional required for applicable instructions and duties | Refuse affected disclosure/disposition on unknown restriction; revoke unsafe rights regardless of hold |
| Profile / Verification / Attendance and domain owners | Qualified presentation names, verification/guest eligibility facts | Conditional | Source retains ownership, provenance and disclosure; no profile copy or automatic role from verification |
| Integrations | Scoped external exchange | Optional | Verified mapping/import proposals; no external access authority |
| Reporting / Notifications / Caching | Scoped source report, notification intent, eligible derived value | Optional | No duplicate authority, no receipt-as-approval, current disclosure required; absent native administration remains useful |
| Theme Manager / UI | Effective semantic theme and shared components | Required only when optional native presentation selected | Headless unaffected if omitted; selected UI fails safely rather than unthemed or inaccessible |
| Help / i18n | Native resource contribution conventions | Contribution, runtime Help optional | Source publishes help and messages; essential labels and recovery instructions independent of Help service |

No mandatory external policy provider or runtime Workflow call for ordinary decisions or no-procedure changes. Governed effects refuse when qualified policy or completion proof is unavailable; the receiving contract is defined here even where provider implementation is pending. Cryptographic now has a published target contract; it is not an accepted implementation. Existing direct mutators, paused-read behaviour, broad wildcard expansion, risk-driven pending changes and best-effort denial sink are migration differences, not target behaviours.



### Public value and composition types

The types below are normative TypeScript shapes. `Id` is an owner-issued opaque safe ASCII identifier (1–128 characters; existing pattern `^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$`); `Uuid` is a canonical lower-case UUID. `Instant` is Clock canonical UTC interchange, `Revision` positive safe integer. Every property is required unless marked optional; absence and null are distinct. Objects are strict, immutable on return, with no undeclared properties. The record envelope and value limits below apply equally to JSON and typed calls. Only source-qualified handles may enter a trusted core call; TypeScript alone does not establish trust.

```ts
export type Id = string
export type Uuid = string
export type Instant = string
export type Revision = number // Authorisation-owned positive safe integer
export type SourceRevision = string // opaque nonempty bounded ASCII; never numerically compared
export type Risk = 'low' | 'medium' | 'high' | 'critical'
export type Scalar = string | number | boolean | null
export type Scope =
  | { installationId: Id; domain: 2; kind: 'installation' }
  | { installationId: Id; domain: 3; kind: 'tenant'; tenantId: Id; groupId: Id }
export type Assurance = { level: 'aal1' | 'aal2'; phishingResistant: boolean; maxAgeSeconds?: number }
export type Observation = { revision: SourceRevision; asOf: Instant; validUntil: Instant }
export type VerifiedAssurance = { level: 'aal1' | 'aal2' | null; phishingResistant: boolean; phishingResistantAt: Instant | null }
export type CallerAssertion = Observation & { context: Scope } & (
  | { kind: 'person' | 'service' | 'break-glass'; principalId: Id; sessionId: Id; authenticatedAt: Instant; assurance: VerifiedAssurance; standing: 'allowed' | 'resume-only' | 'cancel-closure-only' | 'verification-only'; service?: { owningGroupId: Id; credentialId: Id; audience: Id } }
  | { kind: 'guest'; guestId: Id; sessionId: Id; source: Id; eligibilityRef: Id; resourceType: Id; resourceId: Id; permissions: readonly string[]; purpose: string; authenticatedAt: Instant; assurance: VerifiedAssurance }
  | { kind: 'public' }
)
export type ResourceRef = { owner: Id; type: Id; id: Id; scope: Scope }
export type ResourceDescriptor = ResourceRef & Observation & {
  creatorPrincipalId?: Id; facts: Readonly<Record<string, Scalar>>;
  publicEligible: boolean; guestEligible: boolean; prohibited: boolean
}
export type DecisionInput = { caller: CallerAssertion; permission: string;
  resource: ResourceDescriptor; context: Scope; purpose: string; correlationId: Uuid }
export type Decision = { permission: string;
  sourceRevisions: Readonly<Record<string, SourceRevision>>; policyRevision: SourceRevision | null;
  obligations: readonly string[] } & (
  | { outcome: 'allow'; allowed: true; evaluatedAt: Instant; validUntil: Instant; via?: 'role' | 'personal-group' | 'grant' | 'installation' | 'guest' | 'public' | 'emergency' }
  | { outcome: 'deny'; allowed: false; reason: string; evaluatedAt: Instant | null; validUntil: null }
  | { outcome: 'step-up'; allowed: false; requirement: Assurance; evaluatedAt: Instant; validUntil: null }
  | { outcome: 'unavailable'; allowed: false; reason: string; evaluatedAt: Instant | null; validUntil: null }
)
export type FactType = 'string' | 'number' | 'boolean' | 'null'
export type PermissionDefinition = {
  owner: Id; name: string; description: string; risk: Risk; effect: 'view' | 'change';
  scopes: readonly ('installation' | 'tenant')[]; publicEligible: boolean; guestEligible: boolean;
  delegable: boolean; ownerDelegable: boolean; facts: Readonly<Record<string, FactType>>;
  assurance?: Assurance; revision: Revision; status: 'active' | 'retired'
}
export type Operand = Scalar | readonly Scalar[] | { ref: 'subject.principalId' }
export type Condition = { attribute: string; operator: 'equals' | 'not-equals' | 'in' | 'not-in'; value: Operand }
export type Rule = { effect: 'permit' | 'deny'; delegable: boolean; permission: string; when: readonly Condition[] }
export type Envelope = { id: Id; scope: Scope; revision: Revision; createdAt: Instant; updatedAt: Instant;
  actorId: Id; correlationId: Uuid }
export type RoleDefinition = Envelope & { name: string; description?: string; builtIn: boolean;
  rules: readonly Rule[]; catalogueRevision: Revision; state: 'active' | 'retired' }
export type AssignmentScope = 'group' | 'group-and-descendants' | 'installation'
export type RoleAssignment = Envelope & {
  principalId: Id; roleId: Id; roleRevision: Revision; assignmentScope: AssignmentScope;
  authorityRef: Id; membershipRef?: Id; validFrom: Instant; expiresAt: Instant | null;
  eligible: boolean; activeUntil: Instant | null; state: 'active' | 'eligible' | 'restricted' | 'revoked' | 'expired';
  confirmedAt: Instant | null
}
export type Grantee = { kind: 'principal'; principalId: Id } | { kind: 'group'; groupId: Id }
export type Grant = Envelope & { issuerId: Id; grantee: Grantee; resource: ResourceRef;
  resourceRevision: SourceRevision; permissions: readonly string[]; validFrom: Instant; expiresAt: Instant;
  onwardDelegation: boolean; independent: boolean; authorityRef: Id; parentId?: Id;
  remainingDepth: number; recipientContext: Scope; state: 'active' | 'restricted' | 'revoked' | 'expired'; purpose: string }
export type GroupAccess = Envelope & { memberRoleId: Id | null; guestRoleId: Id | null;
  reviewIntervalDays: number | null; lastReviewId: Id | null }
export type RevisionExpectation = { owner: Id; kind: Id; id: Id; revision: Revision | SourceRevision }
// Own revisions are integers, external revisions opaque strings; owner + kind + ID identify each expectation.
export type Command = { commandId: Uuid; correlationId: Uuid; scope: Scope; expected: readonly RevisionExpectation[] }
export type Justification = { reasonCode: string; reference?: string }
export type RoleSpecification = { roleId: Id; name: string; description?: string; rules: readonly Rule[] }
export type ChangeTarget =
  | { kind: 'role.assign'; principalId: Id; roleId: Id; roleRevision: Revision; assignmentScope: AssignmentScope; expiresAt: Instant | null; eligible: boolean }
  | { kind: 'role.unassign' | 'role.restrict' | 'assignment.confirm'; assignmentId: Id }
  | { kind: 'role.activate'; assignmentId: Id; durationMinutes: number }
  | { kind: 'role.deactivate'; assignmentId: Id }
  | { kind: 'grant.create'; resource: ResourceDescriptor; grantee: Grantee; recipientContext: Scope; permissions: readonly string[]; purpose: string; expiresAt?: Instant; onwardDelegation: boolean; independent: boolean; parentId?: Id }
  | { kind: 'grant.revoke' | 'grant.restrict'; grantId: Id; resource: ResourceDescriptor }
  | { kind: 'role.define'; role: RoleSpecification }
  | { kind: 'role.delete'; roleId: Id }
  | { kind: 'group.change-default-roles'; memberRoleId: Id | null; guestRoleId: Id | null }
  | { kind: 'group.change-review-interval'; reviewIntervalDays: number | null }
  | { kind: 'installation.assign' | 'installation.unassign'; principalId: Id; roleId: Id; authorityRef: Id }
  | { kind: 'access-policy.change'; settings: SecuritySettings }
export type ChangeIntent = Command & Justification & { target: ChangeTarget }
export type Digest = { version: 1; profile: string; value: string }
export type ProcedureEvidence = Observation & (
  | { status: 'not-required'; policyRevision: SourceRevision }
  | { status: 'complete'; commandId: Uuid; digest: Digest; scope: Scope; policyRevision: SourceRevision;
      procedureRevision: SourceRevision; domainRevisions: readonly RevisionExpectation[]; procedureRef: Id;
      participantRefs: readonly Id[]; provenanceRef: Id }
  | { status: 'pending'; policyRevision: SourceRevision; procedureRef: Id; commandId: Uuid; digest: Digest; scope: Scope }
  | { status: 'unknown' | 'invalid'; policyRevision?: SourceRevision; procedureRef?: Id }
)
export type AccessChange = Envelope & { commandId: Uuid; requesterId: Id; beneficiaryId?: Id;
  intent: PublicChangeIntent; risk: Risk; digest: Digest; policyRevision: SourceRevision; procedureRef?: Id;
  evidenceRef?: Id; expiresAt: Instant; committedAt?: Instant;
  state: 'recorded' | 'committed' | 'refused' | 'cancelled' | 'expired'; resultRef?: Id }
export type CommandResult = { commandId: Uuid } & (
  | { outcome: 'committed' | 'unchanged'; certainty: 'committed'; resultRef: Id; revision: Revision }
  | { outcome: 'awaiting-procedure'; certainty: 'no-effect'; changeId: Id; procedureRef: Id }
  | { outcome: 'refused' | 'conflict' | 'expired'; certainty: 'no-effect'; code: ErrorCode }
  | { outcome: 'cancelled'; certainty: 'no-effect'; resultRef?: Id; revision?: Revision }
  | { outcome: 'uncertain'; certainty: 'unknown'; code: 'outcome-uncertain' }
)
export type Query = { scope: Scope; filters?: { id?: Id; state?: string; roleId?: Id; permission?: string;
  principalId?: Id; from?: Instant; until?: Instant }; sort?: 'id' | 'name' | 'expiry' | 'effective' | 'updated';
  limit?: number; cursor?: string }
export type Page<T> = { items: readonly T[]; scope: Scope; snapshot: Observation; // owner snapshot revision is its actual canonical decimal token
  continuation: string | null; completeness: 'complete' | 'partial' | 'unknown' }
export type ScopeResult = Page<{ kind: 'group'; groupId: Id } | { kind: 'resource'; resource: ResourceRef }> & { permission: string; exclusions: readonly string[] }
export type Preview = { risk: Risk; digest: Digest; affected: Page<{ principalId: Id; permission: string; effect: 'widen' | 'restrict' | 'unchanged' }>;
  conflicts: readonly string[]; expected: readonly RevisionExpectation[] }
export type ReviewItem = { id: Id; recordId: Id; revision: Revision; state: string; disposition?: 'confirm' | 'remediate' | 'unresolved'; linkedChangeId?: Id }
export type AccessReview = Envelope & { snapshot: Observation; dueAt: Instant; completedAt?: Instant;
  state: 'open' | 'completed' | 'overdue'; items: Page<ReviewItem> }
export type RoleDocument = { format: 'nuxt-layers.authorisation.roles'; version: 1; scope: Scope;
  catalogueRevision: Revision; revision: Revision; roles: readonly RoleSpecification[]; digest: Digest }
export type ExportResult = { scope: Scope; snapshot: Observation; records: Page<RoleAssignment | Grant | GroupAccess | AccessChange | AccessReview | RoleDefinition>;
  disposition: 'complete' | 'partial' | 'held' | 'absent'; limitations: readonly string[] }
export type DispositionResult = CommandResult & { removed?: number; retained?: number; held?: number; limitations?: readonly string[] }
export type LifecycleInput = { eventId: Uuid; source: Id; stream: Id; sourceRevision: SourceRevision; sequence: Revision;
  type: 'standing' | 'membership' | 'owner' | 'hierarchy' | 'group' | 'tenant' | 'session' | 'resource-withdrawal' | 'resource-transfer';
  scope: Scope; targetId: Id; occurredAt: Instant; correlationId: Uuid }
export type Progress = { processed: number; pending: number | null; failed: number; checkpoint: string | null;
  status: 'complete' | 'partial' | 'uncertain' | 'restricted' }
export type ReportMeasure = 'active-assignments' | 'inactive-assignments' | 'eligible-assignments' | 'effective-grants' |
  'expired-grants' | 'revoked-grants' | 'changes' | 'overdue-reviews' | 'privileged-decisions' | 'denials' |
  'evidence-gaps' | 'reconciliation-age' | 'outbox-backlog'
export type ReportRow = { measure: ReportMeasure; dimensions: Readonly<Record<string, Scalar>>; value: number | null }
export type OperationalStatus = { scope: Scope; state: 'ready' | 'degraded' | 'restricted' | 'unavailable';
  asOf: Instant; providers: readonly { name: string; status: 'ready' | 'unavailable' | 'degraded' }[];
  backlog: number | null; oldestPendingAt: Instant | null; checkpoint: string | null;
  overdueReviews: number | null; evidenceGaps: number | null; recoveryStatus: string; capacityLimited: boolean }
export type ErrorCode = 'unauthenticated' | 'forbidden' | 'insufficient-assurance' | 'validation-failed' |
  'conflict' | 'procedure-required' | 'evidence-required' | 'rate-limited' | 'unavailable' | 'outcome-uncertain' | 'internal-error'
export type AuthorisationFailure = { code: ErrorCode; messageKey: string; correlationId: Uuid;
  certainty: 'no-effect' | 'committed' | 'unknown'; reason?: string; requirement?: Assurance; retryAfterSeconds?: number; commandId?: Uuid }
export type Result<T> = { ok: true; value: T } | { ok: false; error: AuthorisationFailure }
```

Configuration settings use the following typed shape; partial effective values are validated and resolved using the Settings table. The selected source revision and observation accompany each scope's effective settings. No arbitrary settings keys.

```ts
export type SecuritySettings = {
  assurance?: Partial<Record<Risk, Assurance>>;
  directory?: { maxStalenessSeconds: number };
  grants?: { externalEnabled: boolean; defaultDays: number; maxDays: number; externalMaxHours: number; delegationDepth: number };
  roles?: { personalGroupRole: 'owner' | null };
  group?: { defaultMemberRole: Id | null; defaultGuestRole: Id | null; reviewIntervalDays: number | null };
  retention?: { outboxDays: number; changeDays: number; receiptDays: number; backupMaxDays: number };
  limits?: { managementPerMinute: number; decisionsPerMinute: number; decisionDeadlineMs: number; managementDeadlineMs: number };
  maintenance?: { intervalSeconds: number; batchLimit: number };
}
export type SourceResult<T> = { status: 'current'; value: T; observation: Observation } |
  { status: 'absent'; observation: Observation } | { status: 'unavailable' }
export type QualifiedSettings = { scope: Scope; settings: SecuritySettings; sources: readonly RevisionExpectation[] }
export type Mechanism = 'policy' | 'workflow' | 'audit' | 'privacy' | 'legal' | 'configuration' | 'presentation'
export type Applicability = { mechanism: Mechanism; mode: 'not-applicable' | 'required' | 'unknown'; authorityRef: Id }
export type CommitGuard = { validUntil: Instant; revisions: readonly RevisionExpectation[];
  commit<T>(effect: () => Promise<T>): Promise<T>; release(): Promise<void> }
export type ReadOptions = { consistency: 'strong' | 'bounded'; deadline: Instant; signal?: AbortSignal }
export type Standing = { principalId: Id; kind: 'person' | 'service' | 'break-glass'; status: 'active' | 'paused' | 'suspended' | 'ended' }
export type GroupFacts = { scope: Scope; lineage: readonly Id[]; state: 'active' | 'orphaned' | 'archived'; personalOf: Id | null; ownerIds: readonly Id[] }
export type Membership = { id: Id; principalId: Id; group: GroupFacts; status: 'active' | 'paused' | 'suspended' | 'ended' }
export type Producer = Observation & { source: Id; audience: 'authorisation'; scope: Scope; operations: readonly string[] }
export type AuthorisationDirectory = {
  standing(principalId: Id, scope: Scope, options: ReadOptions): Promise<SourceResult<Standing>>;
  group(scope: Scope, options: ReadOptions): Promise<SourceResult<GroupFacts>>;
  memberships(principalId: Id, query: Query, options: ReadOptions): Promise<SourceResult<Page<Membership>>>;
}
export type AuthorisationGovernance = {
  facts(scope: Scope, options: ReadOptions): Promise<SourceResult<GroupFacts>>;
  appointment(scope: Scope, principalId: Id, authorityRef: Id, options: ReadOptions): Promise<SourceResult<{ eligible: boolean }>>;
}
export type AuthorisationSecurity = {
  verifyCaller(caller: CallerAssertion, options: ReadOptions): Promise<SourceResult<CallerAssertion>>;
  verifyProducer(producer: Producer, operation: string, options: ReadOptions): Promise<SourceResult<Producer>>;
  verifyResource(resource: ResourceRef, options: ReadOptions): Promise<SourceResult<ResourceDescriptor>>;
  resolvePolicy(input: { intent: ChangeIntent; actor: CallerAssertion; risk: Risk; digest: Digest; widening: boolean; revoking: boolean; beneficiaryId?: Id }, options: ReadOptions): Promise<SourceResult<ProcedureEvidence>>;
  verifyRevisions(expected: readonly RevisionExpectation[], options: ReadOptions): Promise<SourceResult<readonly RevisionExpectation[]>>;
  acquireCommitGuard(expected: readonly RevisionExpectation[], options: ReadOptions): Promise<SourceResult<CommitGuard>>;
  effectiveSettings(scope: Scope, options: ReadOptions): Promise<SourceResult<QualifiedSettings>>;
  applicability(scope: Scope, mechanism: Mechanism, purpose: string, options: ReadOptions): Promise<SourceResult<Applicability>>;
  constraints(resource: ResourceRef, caller: CallerAssertion, purpose: string, options: ReadOptions): Promise<SourceResult<{ prohibited: boolean }>>;
  disposition(instructionRef: Id, scope: Scope, options: ReadOptions): Promise<SourceResult<{ permitted: boolean; held: boolean }>>;
}
export type AuthorisationClock = { now(): Instant; assurance(): Promise<SourceResult<{ trusted: boolean }>> }
export type AuthorisationIdentifiers = { uuid(): Uuid }
export type IntegrityContext = { scope: Scope; purpose: 'command' | 'role-document' | 'query-cursor'; resource: Id }
export type AuthorisationIntegrity = {
  digest(bytes: Uint8Array, context: IntegrityContext): Promise<Result<Digest>>;
  verifyDigest(bytes: Uint8Array, digest: Digest, context: IntegrityContext): Promise<Result<boolean>>;
  protectCursor(bytes: Uint8Array, binding: Uint8Array, context: IntegrityContext): Promise<Result<string>>;
  openCursor(value: string, binding: Uint8Array, context: IntegrityContext): Promise<Result<Uint8Array>>;
}
export type DatabaseConnection = { query(sql: string, parameters?: readonly unknown[]): Promise<{ rows: readonly unknown[]; rowCount: number | null }>; release(): void }
export type AuthorisationDatabase = { pool: { connect(): Promise<DatabaseConnection> }; migrationPool: { connect(): Promise<DatabaseConnection> }; diagnosticPool?: { connect(): Promise<DatabaseConnection> }; schema?: string }
export type EvidenceReceipt = { eventId: Uuid; scope: Scope } & (
  | { status: 'confirmed'; receiptRef: Id; assertionFingerprint: Digest; receivedAt: Instant }
  | { status: 'pending' | 'rejected' | 'unknown' | 'unavailable'; receiptRef?: Id }
)
export type AuthorisationEvidence = {
  capture(event: AuthorisationEvent, options: ReadOptions): Promise<SourceResult<EvidenceReceipt>>;
  reconcile(eventId: Uuid, fingerprint: Digest, scope: Scope, options: ReadOptions): Promise<SourceResult<EvidenceReceipt>>
}
export type AuthorisationEventSink = { publish(event: AuthorisationEvent, options: ReadOptions): Promise<{ status: 'accepted' | 'duplicate' | 'refused' | 'unknown'; eventId: Uuid; custodyRef?: Id }> }
export type AuthorisationSubjectResolver = { resolveCaller(event: unknown): Promise<CallerAssertion | null> }
export type PresentationOptions = { enabled: boolean; pagesEnabled?: boolean; paths?: Partial<Record<'groupAccess' | 'sharing' | 'tenantRoles' | 'change' | 'self' | 'review' | 'installation' | 'reporting', string>>; signInRoute?: string; locale?: string }
export type AuthorisationServiceAuthority = { owner: Id; producer: Producer }
export type CompositionOptions = {
  installationId: Id; database: AuthorisationDatabase; authority: AuthorisationServiceAuthority;
  sources: { directory: AuthorisationDirectory; governance: AuthorisationGovernance };
  clock: AuthorisationClock; identifiers: AuthorisationIdentifiers; integrity: AuthorisationIntegrity;
  errors: { normalise: (failure: AuthorisationFailure) => AuthorisationFailure };
  declarations: readonly PermissionDefinition[]; settings: SecuritySettings;
  security: AuthorisationSecurity; evidence?: AuthorisationEvidence; eventSink?: AuthorisationEventSink;
  http?: { baseOrigin: string; resolver: AuthorisationSubjectResolver };
  presentation?: PresentationOptions;
}
export type AuthorisationBinding = { service: AuthorisationService;
  decide(caller: CallerAssertion, action: string, resource: ResourceDescriptor): Promise<{ allowed: boolean; reason: string }>; // trusted request context owns purpose and correlation
  tasks: readonly { name: string; every: number; run(producer: Producer): Promise<Result<Progress>> }[];
  relay(producer: Producer, scope: Scope, limit?: number): Promise<Result<Progress>>;
  bindService(authority: AuthorisationServiceAuthority): Promise<Result<AuthorisationService>>;
  close(): Promise<void> }
export function composeAuthorisation(options: CompositionOptions): Promise<AuthorisationBinding>
```

Only a trusted bound resource-owner service may invoke the decision/eligibility methods; the caller assertion identifies the acting subject, not the invoking service. A composed service binding is scoped to its authenticated service owner and declared operation authority; no public HTTP decision oracle. The core validates the authenticated source binding, scope, revision, observation and validity of each response; source reads cannot call back through the protected operation being decided. `verifyRevisions` is a strong comparison only. For an effect requiring an external revision to remain current, `acquireCommitGuard` must return a source-qualified guard covering the exact expected revisions and expiry; `commit` admits the owner transaction/effect only while those facts remain valid under the owner's concurrency guarantees. Acquire before the final authority check, release in finally; no raw SQL or private cross-schema access. The callback is Authorisation's own transaction, not a provider-owned mutation. A failed guard before execution is no-effect; loss of acknowledgement after execution is uncertain, resolved by command receipt. A source may refuse when its public contract cannot supply this guarantee; no fabricated lock, best-effort read, invented source revision or distributed transaction guarantee. For purely local mutations the local transaction and CAS provide the guard. The evidence port is required before critical release, emergency or exceptional cross-tenant effects as described below; its absence is not an ordinary decision dependency. The source owns independently verified policy absence; no default permit when applicability is unknown. UUID and integrity receiving ports wrap approved public libraries or their conforming substitutes; not custom algorithms. Normalisation must use the canonical Error Normalisation catalogue, preserving approved source code and explicit certainty. A qualified runtime binding never substitutes a mock when a required provider is absent.

## Client and server functions

All service operations return `Promise<Result<T>>`; decision operations return a discriminated Decision in the success result even for a confirmed deny, step-up or unavailable decision; malformed/untrusted calls use the failure variant. `requireAuthorisation` returns a successful allow decision only, otherwise the appropriate safe error. Unexpected provider exceptions are contained; no raw rejection crosses the service boundary. Setup may reject an invalid composition without activating it. Every service method below has one input; trusted caller or producer travels in the server-only invocation envelope, never in HTTP JSON. DecisionInput includes the acting assertion and is invoked only through an independently authenticated service binding. In batch calls the actor and all input callers and contexts must match. The service independently verifies its producer authority on every call; it never derives service authority from the acting subject.

```ts
export type Call<T> = { actor: CallerAssertion; correlationId: Uuid; input: T }
export type SourceCall<T> = { producer: Producer; correlationId: Uuid; input: T }
export type R<T> = Promise<Result<T>>
export type ScopedId = { scope: Scope; id: Id }
export type BoundedCommand = Command & { limit?: number; checkpoint?: string }
export interface AuthorisationService {
  registerPermissions(call: SourceCall<{ declarations: readonly PermissionDefinition[] }>): R<{ revision: Revision }>
  listPermissions(call: Call<Query>): R<Page<PermissionDefinition>>
  authorise(input: DecisionInput): R<Decision>
  requireAuthorisation(input: DecisionInput): R<Extract<Decision, { outcome: 'allow' }>>
  authoriseBatch(call: Call<readonly DecisionInput[]>): R<readonly Decision[]>
  authorisationQualifies(call: Call<{ principalId: Id; permission: string; resource: ResourceDescriptor; scope: Scope }>): R<'qualifies' | 'not-qualified' | 'unknown'>
  countAuthorisationQualifying(call: Call<{ permission: string; resource: ResourceDescriptor; scope: Scope; excludingPrincipalIds: readonly Id[]; limit: number }>): R<{ count: number; coverage: 'complete' | 'partial' | 'unknown' }>
  listAuthorisationVisibleGroups(call: Call<Query & { permission: string }>): R<ScopeResult>
  explainAccess(call: Call<{ principalId?: Id; permission: string; resource: ResourceRef; scope: Scope; purpose: string }>): R<Decision>
  simulateChange(call: Call<ChangeIntent>): R<Preview>
  requestChange(call: Call<ChangeIntent>): R<CommandResult>
  getChange(call: Call<ScopedId>): R<{ change: AccessChange; procedureStatus: ProcedureEvidence['status'] }>
  executeChange(call: Call<Command & { changeId: Id; digest: Digest }>): R<CommandResult>
  cancelChange(call: Call<Command & { changeId: Id }>): R<CommandResult>
  listChanges(call: Call<Query>): R<Page<AccessChange>>
  listAssignments(call: Call<Query>): R<Page<RoleAssignment>>
  groupAccess(call: Call<{ scope: Scope }>): R<GroupAccess>
  listGrants(call: Call<Query>): R<Page<Grant>>
  tenantRoles(call: Call<Query>): R<Page<RoleDefinition>>
  installationRoles(call: Call<Query>): R<Page<RoleDefinition>>
  self(call: Call<Query>): R<Page<RoleAssignment | Grant>>
  listAccessReview(call: Call<Query>): R<Page<AccessReview>>
  openReview(call: Call<Command>): R<CommandResult>
  recordReviewDisposition(call: Call<Command & { reviewId: Id; itemId: Id; observedRevision: Revision; disposition: 'confirm' | 'remediate' | 'unresolved'; linkedChangeId?: Id }>): R<CommandResult>
  completeReview(call: Call<Command & { reviewId: Id }>): R<CommandResult & { unresolved?: number; remediationRefs?: readonly Id[] }>
  exportAuthorisationRoles(call: Call<{ scope: Scope }>): R<RoleDocument>
  previewRoleImport(call: Call<Command & { document: RoleDocument }>): R<Preview>
  importAuthorisationRoles(call: Call<Command & { document: RoleDocument; digest: Digest }>): R<CommandResult>
  exportAuthorisationData(call: Call<Command & { principalId: Id; purpose: string; instructionRef: Id; cursor?: string }> | SourceCall<Command & { principalId: Id; purpose: string; instructionRef: Id; cursor?: string }>): R<ExportResult>
  exportAuthorisationTenantData(call: Call<Query & { permittedGroups: readonly Id[]; purpose: string }>): R<ExportResult>
  eraseAuthorisationPrincipal(call: SourceCall<Command & { principalId: Id; instructionRef: Id }>): R<DispositionResult>
  disposeAuthorisationGroup(call: SourceCall<Command & { instructionRef: Id; sourceRevision: SourceRevision }>): R<DispositionResult>
  disposeAuthorisationTenant(call: SourceCall<Command & { instructionRef: Id; sourceRevision: SourceRevision }>): R<DispositionResult>
  applySourceLifecycle(call: SourceCall<LifecycleInput>): R<{ status: 'applied' | 'duplicate' | 'stale' | 'gap' | 'refused'; checkpoint: SourceRevision }>
  reconcileSource(call: SourceCall<BoundedCommand & { source: Id }>): R<Progress>
  runAuthorisationMaintenance(call: SourceCall<BoundedCommand>): R<Progress>
  relayAuthorisationOutbox(call: SourceCall<{ scope: Scope; limit?: number }>): R<Progress>
  reconcileEvidence(call: SourceCall<{ scope: Scope; eventId: Uuid; receipt?: EvidenceReceipt; checkpoint?: string }>): R<EvidenceReceipt>
  getCommandResult(call: Call<{ scope: Scope; commandId: Uuid }>): R<CommandResult | { outcome: 'unknown'; commandId: Uuid }>
  accessReport(call: Call<Query & { measures: readonly ReportMeasure[]; dimensions: readonly ('scope' | 'risk' | 'role' | 'state' | 'day' | 'week' | 'month')[] }>): R<Page<ReportRow>>
  getOperationalStatus(call: Call<{ scope: Scope }>): R<OperationalStatus>
  restrictScope(call: SourceCall<Command & Justification & { authorityRef: Id }>): R<CommandResult>
  resumeScope(call: SourceCall<Command & Justification & { authorityRef: Id }>): R<CommandResult>
}
```

For GET requests, query parameters are the operation's scalar filters, limit, cursor and sort; the selected server context supplies scope. Path IDs bind exact target and must agree with the selected scope. POST JSON is the operation input minus trusted actor/producer and path identifiers; duplicate supplied identifiers are rejected, not preferred. UUID correlation is established on the server or validated against the trusted request context. HTTP response body is the same Result envelope with safe projection; query/command status and error HTTP statuses follow the catalogue. The typed client `useAuthorisation()` exposes only the HTTP-mapped method names with these browser-safe inputs and outputs; no producer, server decision or arbitrary subject claims. HTTP never accepts a trusted resource descriptor from browser; resolve its resource reference through its owner. Abort before submission is no effect; after submission consult the receipt. Read cancellation stops delivery and never confers permission.


### Exact browser input and response bindings

```ts
export type BrowserChangeTarget =
  | Exclude<ChangeTarget, { kind: 'grant.create' | 'grant.revoke' | 'grant.restrict' }>
  | (Omit<Extract<ChangeTarget, { kind: 'grant.create' }>, 'resource'> & { resource: ResourceRef })
  | (Omit<Extract<ChangeTarget, { kind: 'grant.revoke' | 'grant.restrict' }>, 'resource'> & { resource: ResourceRef })
export type PublicChangeIntent = Omit<ChangeIntent, 'target'> & { target: BrowserChangeTarget }
export type BrowserCommand = Pick<Command, 'commandId' | 'expected'>
export type BrowserQuery = Omit<Query, 'scope'>
export type BrowserChangeIntent = BrowserCommand & Justification & { target: BrowserChangeTarget }
```

Only opaque target references, not trusted facts, pass into browser inputs or outputs. A ResourceRef's scope is asserted target identity, not authority; resolve its entire descriptor from the owner and compare the returned ownership/scope. A Change record returned to a client or other consumer contains PublicChangeIntent, never raw descriptor facts, session claims, policy payload or producer credential. Store the immutable verified command fingerprint and qualified references, not a duplicate provider snapshot. Scope in filter/path is a selector only; server resolves and authorises the exact requested scope before any read. For tenant paths the server resolves a verified authorising group for the named tenant (no synthetic root/group). For installation paths use Domain 2 only. Remaining paths bind group, change, review/item or command to existing owner scope; missing or undisclosed targets return the same forbidden response.

| HTTP operation | Client arguments (in addition to path IDs) |
|---|---|
| listPermissions, listChanges, listAssignments, listGrants, tenantRoles, installationRoles, self, listAccessReview | BrowserQuery (filters, sort, limit, cursor) |
| listAuthorisationVisibleGroups | BrowserQuery plus permission |
| groupAccess, getChange, exportAuthorisationRoles, getCommandResult, getOperationalStatus | no additional body or selectors |
| explainAccess | principalId? (otherwise self), resource: ResourceRef, permission, purpose |
| simulateChange, requestChange | BrowserChangeIntent |
| executeChange | BrowserCommand plus digest |
| cancelChange, completeReview, openReview | BrowserCommand |
| recordReviewDisposition | BrowserCommand plus observedRevision, disposition, linkedChangeId? |
| previewRoleImport | BrowserCommand plus document |
| importAuthorisationRoles | BrowserCommand plus document and digest |
| accessReport | BrowserQuery plus measures and dimensions |

GET query encoding: flatten filters as id/state/roleId/permission/principalId/from/until; sort/limit/cursor are individual values. Repeated measures/dimensions parameters represent arrays; reject undeclared/repeated scalar keys, malformed integers, whitespace-only IDs and unqualified filters. Empty parameters are invalid except omitted optional fields. POST uses application/json; commandId is required and if an Idempotency-Key header is present must be identical. No scope/caller/producer/correlation override in POST body. Server constructs full Command with the authoritative scope and server-established correlation. Path parameters are percent-decoded once, validated against ID bounds and never concatenated into SQL. All HTTP results are JSON, no-store; unauthorised record absence and forbidden share the same response. Use the Result shape with only authorised projections. Preview is a read-only POST and never grants or commits access; do not reserve a command ID merely for preview. For a command outcome `conflict`, HTTP 409; refused maps to its code's HTTP status; uncertain maps to 503 and receipt reconciliation; awaiting-procedure 202; successful new creation 201, other known successes 200. Never return HTTP 200 for a false allow or a security denial as though the effect succeeded.

`useAuthorisation()` returns a typed client with the HTTP operation names above. Each takes a single object of the listed arguments plus path IDs named exactly as the route placeholders; returns Promise<Result<the corresponding projected service value>>. Server-only methods are absent. No browser credential, raw decision trace, evidence custody body or private error reason is returned. A visible scope page or preview cannot replace a current server check.

### Canonical identity, digest and cursor interoperability

Use RFC 8785 canonical JSON (UTF-8, no BOM/newline, no duplicate keys, no undefined/non-finite numbers, no coercion) for source-owned immutable command and role-document digest inputs. This is consistent with the Cryptographic and Audit target contracts. Canonicalisation is Authorisation's serialization responsibility; cryptographic operations belong solely to Cryptographic. Current creation digest profile is sha256-v1 when authorised by the independently supplied approved profile; use version 1 plus lower-case hexadecimal 64-character digest, never opaque hash labels without version. If this profile is not approved for the selected scope, refuse rather than substitute; migrations explicitly qualify old/new profile and revalidate source authority.

- Intent commitment: canonical object { version: 1, purpose: 'authorisation.command', operation, scope, actor: { kind, id }, commandId, expected, target, reasonCode, reference? }. Actor id is the source-verified opaque subject or producer ID. The operation is the exact service name (requestChange or importAuthorisationRoles, etc.); target includes exact immutable intended operation input, including verified resource reference and source revision, not ephemeral facts or session identifiers. The target of an import is the role-document digest plus authorised scope and revision. Exclude correlationId, timestamps supplied for transport, procedure evidence and result from the command commitment. Expected revisions sorted by owner, kind, id as UTF-8 lexical ascending; set-like permission lists uniquely sorted; ordered rule sequences remain ordered. Reject duplicate identifiers or keys. An identical same-actor/scope/command retry is matched to the original fingerprint, not a newly fetched target version; changed intent or scope conflicts. Reverify authority and disclosure before returning an existing receipt, never replay an effect.
- Role document: canonical object { format: 'nuxt-layers.authorisation.roles', version: 1, scope, catalogueRevision, revision, roles } with roles sorted by roleId, rules in declared order, no digest field. Reject invalid versions, scope mismatch, unknown permission or noncanonical role definition; compute hash before preview and verify exact preview digest/target revision on commit. Document digest never proves issuer authority.
- Cursor binding: canonical object { version: 1, purpose: 'authorisation.query-cursor', scope, callerKind, callerId, operation, filter, sort, pageSize, generation, expiresAt }. The encrypted cursor payload contains only the last authorised stable sort key/id and snapshot revision. Bind the expected scope/caller/operation/filter/sort/page-size independently; use provider-authenticated context for generation and expiry, validate expiry and all fields after opening, reject changed generation/authority, expiry or tampering. Encode returned canonical provider wire as unpadded base64url, bounded 16 KiB; no visible access facts or reusable token. Cursor issuance and read require authorised source, correct scoped integrity profile and current source qualification.

Qualified policy and procedure evidence must bind the exact committed intent fingerprint and source revisions, not the mutable UI preview or a different command's idempotency key. For a received provider revision use the issuing source's exact token instead of coercing or incrementing it. An ordered source stream uses a separate positive integer sequence; detect gaps on sequence, not opaque revision; checkpoint authority remains with source. Only own record/catalogue revisions are numerically compared.

### Shared values and operation semantics

Use the canonical public contract definitions in the Information architecture. The operation catalogue is normative for target exports. All stateful queries and commands are asynchronous bounded server operations. Pure schema validation and rule matching may be synchronous; no asynchronous policy result is treated as a synchronous permit.

| Field | Type | Contents |
|---|---|---|
| CallerAssertion | Trusted identity/guest/public/service context | Installation/domain, principal or guest reference and kind, verified active session/standing when applicable, authentication instant, AAL and phishing-resistant flag, validity, source revision; never from browser claims |
| ResourceDescriptor | Source-owned typed reference | Owner artefact, type, ID, installation/domain, tenant/group if applicable, creator reference if needed, source revision/as-of/valid-until, declared typed facts, public/guest eligibility and constraints where applicable |
| DecisionInput | CallerAssertion, permission, ResourceDescriptor, authorised request context, purpose/correlation | Exact requested action and scope; verify type and all binding |
| Decision | Discriminated allow/deny/step-up/unavailable | Permission, safe outcome, internal reason, required assurance if step-up, source/policy revisions, evaluated instant and validity; optional route provenance only for authorised internal explanation. No reusable token |
| ScopeResult | Bounded scope page | Effective installation/tenant, authorised candidate groups/resource references, exclusions/limits, snapshot and continuation, freshness/completeness; not blanket item authority |
| ChangeIntent | Typed discriminated target | Kind and fields from Roles, assignments, delegation and access changes/Typed operations and HTTP mapping, actor/beneficiary, exact scope, expected revisions, command ID, reason code, optional reference, correlation; immutable canonical digest |
| ProcedureEvidence | Independently verified Policy/Workflow result | Confirmed absence or applicable governing revision/conditions; if required, qualified completion bound to command ID/digest, scope, participants, policy/procedure revisions, domain revision, expiry and provenance. Invalid, pending or unknown is not completion |
| CommandResult | Discriminated committed/unchanged/refused/conflict/cancelled/expired/uncertain | Command ID, result/revision or authorised reason, effect certainty, applicable evidence reference; awaiting-procedure is qualified external status with no committed effect |
| Page | Items, snapshot, continuation, completeness | Scope and filter bound, stable sort with ID tie-breaker; stale cursor rejected, no count over unauthorised candidates |
| Review/Export | Scoped records, revision/checkpoint, limitations | Data projection with source/provenance, explicit incomplete/held/unknown status; no unauthorised fields |
| LifecycleInput | Authenticated producer, event ID, source revision, type, scoped opaque references | Verified event from actual source; duplicate/reordered/gap handling per Consistency, lifecycle and recovery |

Input fields are strictly validated, unknown fields refused. Reason codes are registered lowercase hyphenated tokens, references ≤64 safe characters; no raw user/provider text. Queries accept only declared exact ID, status, role, permission, subject, expiry and time-range filters applicable to that type; sort by ID, name where appropriate, effective/expiry or updated instant. No free-text shared discovery of security records. Authorise before candidate selection, counts, facets or pagination. Cursors are opaque, integrity-protected and bound to caller, scope, filters, generation and expiry (five minutes); reauthorise each page. Exports are bounded streamed/paged data, not permanent public files; recheck authority during delivery.

### Typed operations and HTTP mapping

HTTP base is /api/authorisation. Paths below are relative to it; a dash denotes server-only. Use the same typed service, rules and permissions for HTTP, direct invocation, composed workflows and UI. No administrative endpoint exposes unrestricted mutators or the bootstrap/producer port. P is the permission prefix authorisation. (for example P.roles:view means authorisation.roles:view). S means verified self in the actual context; A means authenticated trusted resource-owner service with explicitly scoped callable authority; O means named approved producer/maintenance identity, not ordinary operator role. Every entry also requires current context and applicable assurance.

| Typed operation | HTTP method and path | Permission | Input → Output |
|---|---|---|---|
| registerPermissions | — | O, verified declaration owner | Versioned declarations → accepted catalogue revision or conflict |
| listPermissions | GET /permissions | P.roles:view in selected scope | Scope, filters/page → Page of visible definitions/risk |
| authorise | — | A | DecisionInput → Decision |
| requireAuthorisation | — | A | DecisionInput → allow or typed refusal; never business commit |
| authoriseBatch | — | A | 1..100 same-context inputs → one Decision per input, independent failures |
| authorisationQualifies | — | A with scoped eligibility-query authority | Principal, permission, resource, scope → qualifies/not/unknown independent of session, never permit |
| countAuthorisationQualifying | — | A as above | Resource, permission, exclusions, limit ≤100 → bounded count, coverage/unknown; cannot disclose unseen identities |
| listAuthorisationVisibleGroups | GET /visible-groups | S; A for service scope | Permission, context, filters/page → ScopeResult |
| explainAccess | POST /explain | S for own access or P.roles:view plus resource disclosure authority | Exact authorised subject/resource/action → safe Decision explanation, route source and limits |
| simulateChange | POST /changes/preview | Permission of requested change | ChangeIntent → affected visible rights, risk, conflicts, current revisions; no mutation or actual permit |
| requestChange | POST /changes | Per kind below | ChangeIntent → CommandResult/change reference |
| getChange | GET /changes/:changeId | Requester/beneficiary with current disclosure or P.roles:view | Change ID → scoped change and qualified external procedure status |
| executeChange | POST /changes/:changeId/execute | Current permission for requested change | ID, digest, expected revisions, command ID; independently verified evidence resolved server-side → CommandResult |
| cancelChange | POST /changes/:changeId/cancel | Requester or authorised scoped manager | ID, expected revision, command ID → cancelled/unchanged/conflict |
| listChanges | GET /groups/:groupId/changes | P.roles:view | Scope, state/page → Page of changes |
| listAssignments | GET /groups/:groupId/assignments | P.roles:view | Scope, filters/page → Page of assignments with provenance |
| groupAccess | GET /groups/:groupId/access | P.roles:view | Group → defaults, review interval, revision |
| listGrants | GET /groups/:groupId/grants | P.grants:manage | Group, filters/page → Page of scoped grants |
| tenantRoles | GET /tenants/:tenantId/roles | P.roles:view in authorised tenant group | Tenant, filters/page → Page of role definitions with risk |
| installationRoles | GET /installation/roles | P.installation:view | Installation scope, page → Page of installation roles |
| self | GET /me | S | Current context/page → own live/eligible/inactive rights and expiry; no other person's history |
| listAccessReview | GET /groups/:groupId/access-review | P.role-assignments:manage | Scope, status/page → Page of review summaries/items |
| openReview | POST /groups/:groupId/access-reviews | P.role-assignments:manage | Scope, command ID, revision → review ID and snapshot |
| recordReviewDisposition | POST /access-reviews/:reviewId/items/:itemId | P.role-assignments:manage | Item, observed revision, disposition (confirm/remediate/unresolved), linked change, command ID → revision/outcome |
| completeReview | POST /access-reviews/:reviewId/complete | P.role-assignments:manage | Review ID, expected revision, command ID → completed with unresolved/remediation summary |
| exportAuthorisationRoles | GET /tenants/:tenantId/role-document | P.roles:export | Tenant → versioned role document/digest |
| previewRoleImport | POST /tenants/:tenantId/role-import/preview | P.roles:manage | Tenant/document/expected revision → simulation |
| importAuthorisationRoles | POST /tenants/:tenantId/role-import | P.roles:manage | Confirmed preview/digest, command ID, current evidence → atomic result |
| exportAuthorisationData | — | S through qualified privacy request; O with explicit rights authority | Principal, scope, purpose, command/correlation → scoped export or absent/held |
| exportAuthorisationTenantData | — | P.data:export plus qualified tenant scope | Tenant, permitted groups, snapshot/page → export |
| eraseAuthorisationPrincipal | — | O, qualified Privacy/Identity source instruction | Scope, principal, instruction, command ID → removal and retained/held counts |
| disposeAuthorisationGroup / disposeAuthorisationTenant | — | O, qualified Identity lifecycle instruction | Exact group/tenant, source revision, command ID → disposed/restricted/held counts |
| applySourceLifecycle / reconcileSource | — | O, registered source or reconciliation identity | LifecycleInput or scoped checkpoint → applied/duplicate/gap/refused and progress |
| runAuthorisationMaintenance | — | O, scoped execution identity | Scope, limit/checkpoint/command → counts, completed/partial/uncertain |
| relayAuthorisationOutbox | — | O, scoped delivery identity | Scope, limit (default 100, max 1,000), qualified publisher → published/pending/failed counts |
| reconcileEvidence | — | O, scoped evidence producer | Event/receipt/checkpoint → qualified custody status |
| getCommandResult | GET /commands/:commandId | Same actor/current disclosure or permitted scoped manager | Command ID → known result or unknown, never a fabricated rejection |
| accessReport | GET /reports/access | P.reports:view | Scope, measures/dimensions, range/page → qualified aggregates |
| getOperationalStatus | GET /status | P.operations:view in installation context | Scope → readiness, provider, backlog, freshness, capacity and incident status |
| restrictScope / resumeScope | — | O with separately authorised incident/recovery context | Exact scope, qualified authority, reason, expected revision → restricted/reconciled status; resume only after current authority established |

Change kinds and mapping:

| Kind | Required target fields | Permission and risk |
|---|---|---|
| role.assign / role.unassign / role.restrict | Principal, group, role, scope, validity, eligible flag as applicable | P.role-assignments:manage; highest affected risk at least medium; descendant scope critical |
| role.activate / role.deactivate | Own eligible assignment, duration for activation | S; assignment risk, with applicable policy |
| assignment.confirm | Assignment and observed revision | P.role-assignments:manage; no self-confirmation |
| grant.create / grant.revoke / grant.restrict | Exact grant or ID, source descriptor, grantee, permissions, duration, parent/independence if relevant | P.grants:manage and exact delegation authority; creating at least high, cross-tenant critical; revocation at least medium |
| role.define / role.delete | Scope, role definition or ID and revision | P.roles:manage; critical |
| group.change-default-roles / group.change-review-interval | Group, member/guest IDs or interval (1..3650 days or null) | P.group-access:manage; at least high |
| installation.assign / installation.unassign | Installation role, verified invitation/appointment or revocation authority, principal and scope | P.installation:manage; critical, never self-service |
| access-policy.change | Exact intrinsic security setting/rule revision, values and authority | P.policy:manage; critical, no weakening floors |

Existing direct role/grant mutations are not unrestricted public entry points in the target design. Their supported effects are available through the same guarded change operation or narrowly authenticated source lifecycle input; preserve compatibility only where the calling contract can enforce the new trust boundary. The former decision-on-change interface may forward a user's procedure action to the owning Workflow surface through the composition; it must not store approvals or bypass execution verification. No risk-only automatic waiting or approval.

HTTP resolves caller and context on server; validates origin/CSRF for writes, rejects unsupported content type/oversize body, uses no-store and safe error projections. Creation returns 201 only for a newly committed record or explicitly identified new intent; 200 for known query/command result, 202 for accepted immutable intent requiring procedure or explicitly pending reconciliation, never proof of grant. Idempotency key/command ID is mandatory for mutation; repeated identical request returns original status/result, conflicting reuse 409. A trusted typed caller cannot bypass the same security, procedural and evidence checks. Authorisation does not publish anonymous management routes. Resource decision functions stay server-only to avoid a public permission oracle.

### Errors (AUTHZ-03, 07)

Own a versioned Error Normalisation schema-1 catalogue. Public stable code is the listed code; messageKey is authorisation.error.<code> with stable source code and category; normalise explicitly extracted approved codes, not arbitrary error objects. Generic fallback for unknown/unclassified. The caller supplies effect certainty, never infer it from status. Public response exposes only safe code/message reference and approved reason for a caller entitled to see it; internal diagnostic reason is not an enumeration oracle.

| Code | Meaning / category | Outcome and retry | Message reference / disclosure |
|---|---|---|---|
| unauthenticated | Missing/invalid session; unauthenticated | Rejected; sign in | Generic, 401 |
| forbidden | Confirmed refusal, unknown protected target, scope or standing restriction; forbidden | Rejected; no automatic retry | Generic, 403 |
| insufficient-assurance | Otherwise qualified route needs stronger/fresher assurance; forbidden | Rejected; step up then re-evaluate | Only safe requirement, 403 |
| validation-failed | Invalid shape, type, permission declaration, limits or origin; invalid | Rejected; correct input | Approved field/reason only, 400 |
| conflict | Revision, duplicate ID with different input, incompatible role/import or protected invariant; conflict | Rejected; refresh/resolve | Authorised safe reason only, 409 |
| procedure-required | Qualified binding procedure not fulfilled; conflict | No committed effect; use owning procedure | Safe procedure reference if visible, 409 or qualified intent 202 |
| evidence-required | Required source/evidence prerequisite unavailable; unavailable | Refuse effect, or uncertain if submitted; reconcile | Generic, 503 |
| rate-limited | Scoped workload admission refusal; throttled | Rejected; bounded retry-after | Generic, 429 |
| unavailable | Required authority, store, time or policy unavailable/stale; unavailable | Refused before effect or uncertain after submission; reconcile | Generic, 503 |
| outcome-uncertain | Cannot confirm submitted command outcome; unavailable | Uncertain; query receipt, same-ID retry only | Safe command reference, 503 |
| internal-error | Unexpected failure; internal | Unknown/uncertain unless source proves otherwise | Generic, 500 |

Internal reason tokens include unknown-permission, unknown-subject, unknown-group, tenant-mismatch, domain-mismatch, not-permitted, paused, suspended, expired, revoked, explicit-deny, stale-source, missing-fact, insufficient-assurance, self-grant, owner-role, own-request, change-differs, not-eligible, reference-missing, delegation-limit, source-gap, policy-unknown, procedure-invalid, hold-unknown, digest-mismatch and capacity-exceeded. Use these only in authorised explanations/diagnostics; map unknown targets to the same public forbidden response. Do not disclose provider errors, stack traces, secrets or raw facts. For schema/category mismatch use Error Normalisation's generic unclassified result.

### Events, audit, logging and derived information (AUTHZ-08, 12)

Publish source-owned versioned events with immutable event ID, source, type, scope, actor/producer, target type and opaque ID, record revision/stream sequence, outcome, occurred/recorded instants, correlation/causation, risk and approved minimal data. Tenant/group and installation fields follow the record envelope. Event type and payload determine meaning; no arbitrary metadata. Required state-change events commit in the same transaction. Deliver at least once, ordered per stream, consumers deduplicate by event ID and reconcile gaps by revision/checkpoint; relay acknowledgement is not Audit custody. Retry with bounded backoff (1 s to 5 minutes), preserve unacknowledged required events, alert when oldest pending exceeds five minutes, expose replay restricted to the original scope. Never replay a stale role as effective authority.

All types below use the authorisation. prefix; the corresponding Audit assertion uses the registered version, target reference, outcome and source sequence, not a duplicate raw payload.

| Event family / exact suffixes | Trigger and required payload |
|---|---|
| role-defined, role-changed, role-deleted, roles-imported | Committed role/catalogue revision, affected role IDs, change reference and result |
| role-assigned, role-unassigned, role-expired, role-activated, assignment-confirmed, assignment-restricted | Assignment/role/subject references, scope, validity, source authority/revision |
| grant-created, grant-revoked, grant-restricted, grant-expired | Grant/resource/grantee references, parent reference when present, validity and effect |
| change-requested, change-decided, change-held | Immutable intent recorded, committed/refused/cancelled/expired or qualified restriction; intent digest/reference, applicable policy/evidence reference, not Workflow votes |
| group-access-changed, policy-changed, permission-catalogue-changed | Effective old/new revisions, changed field codes and scope |
| review-opened, review-overdue, review-completed | Review reference, scope, due/result and aggregate unresolved count |
| principal-erased, group-disposed, tenant-disposed, retention-applied | Scoped lifecycle instruction, disposition, counts, held/retained status |
| source-reconciled, scope-restricted, scope-resumed | Source/checkpoint or incident reference, effective revision and affected scope |
| denied, privileged-decision, emergency-access, export-performed, evidence-gap | Selected security attempt/outcome, permission/risk, safe target and reason category, assurance class, evidence obligation; no raw request |

Capture tiers: ordinary low/medium allowed reads and routine denial use minimised aggregate diagnostics by default; no indiscriminate browsing history. All role/grant/policy changes, access-review dispositions, scope restriction, erasure/import/export, critical or high-risk privilege attempts/denials, suspected escalation, emergency use and evidence-integrity incidents require durable source capture. For routine committed security changes the transactional outbox establishes source capture; Audit custody is reconciled independently. For critical privileged changes, emergency and exceptional cross-tenant access require qualified Audit evidence before declaring the protected effect authorised for release/commit as applicable; record attempted/authorised evidence first, and the actual committed or failed outcome separately. A failed evidence prerequisite must not produce a positive allow or a false commit; ADR-0007's explicitly governed narrow emergency procedure is the only applicable exception, with mandatory subsequent evidence/review. Denial remains denial during evidence outage; inability to record mandatory attempts triggers restricted admission, security alert and explicit evidence gap rather than fabricated receipt. Bounded rate controls protect denial capture without concealing losses.

Use Audit intake's independently authenticated source-producer path with registered assertions, immutable source IDs, matching definition and exact scope; retain receipt/unknown state and retry same assertion. Audit views/export use normal Authorisation decisions, but intake of Authorisation's own source assertions must not recursively request the same decision or capture itself indefinitely. Logging is optional diagnostics, never evidence custody. Source-owned log codes (prefix authorisation.): decision-refused (info for routine, warning for suspicious), assurance-required (info), invalid-input (warning), source-stale (warning), dependency-unavailable (error), command-conflict (info), commit-uncertain (error), outbox-delayed (warning), evidence-gap (critical), scope-restricted (critical), reconciliation-failed (error), capacity-limited (warning), migration-failed (error), maintenance-failed (error), recovery-completed (info). Include code, severity, component/operation, correlation, qualified scope only where needed, safe dependency class, duration, retry and outcome; no credentials, session IDs, personal names, raw policy expressions or resource contents. Logging failure is separately observable through bounded health counters, never changes a truthful permission result; no recursive reporting loop.

Publish authorised accessReport measures: active/inactive/eligible assignments, effective/expired/revoked grants, changes by kind/outcome, overdue reviews, high/critical decision/denial and evidence-gap counts, reconciliation age and outbox backlog. Dimensions are authorised installation/tenant/group, permission risk, role, state and UTC time period (day/week/month). Use source records or qualified aggregate counters, explicitly distinguish complete/partial and as-of/checkpoint; no counts from outside authorised scope. Reporting owns reusable aggregation/presentation/export; source query supports bounded native operational reports. No unrestricted free-text indexing, global security search or persistent decision cache. Query-time authority applies before selection, totals and export; suppress or exclude unavailable protected sources, never report unknown as zero. Optional Caching may hold only immutable registry/revision data or qualified source facts within Context and decision rules limits, fully keyed by installation/domain/tenant/group/actor where relevant, source and policy revisions and query; invalidate on change, no cache-only permit, fall back to current owner reads or refuse.

### Event type declaration

```ts
export type EventSuffix = 'role-defined' | 'role-changed' | 'role-deleted' | 'roles-imported' |
  'role-assigned' | 'role-unassigned' | 'role-expired' | 'role-activated' | 'assignment-confirmed' | 'assignment-restricted' |
  'grant-created' | 'grant-revoked' | 'grant-restricted' | 'grant-expired' |
  'change-requested' | 'change-decided' | 'change-held' | 'group-access-changed' | 'policy-changed' |
  'permission-catalogue-changed' | 'review-opened' | 'review-overdue' | 'review-completed' |
  'principal-erased' | 'group-disposed' | 'tenant-disposed' | 'retention-applied' |
  'source-reconciled' | 'scope-restricted' | 'scope-resumed' | 'denied' | 'privileged-decision' |
  'emergency-access' | 'export-performed' | 'evidence-gap'
export type AuthorisationEvent = {
  schemaVersion: 1; eventId: Uuid; source: 'authorisation'; type: `authorisation.${EventSuffix}`;
  scope: Scope; actorId: Id; targetType: Id; targetId: Id; revision: Revision; sequence: Revision;
  outcome: string; occurredAt: Instant; recordedAt: Instant; correlationId: Uuid; causationId?: Uuid;
  risk: Risk;
  data: { roleIds?: readonly Id[]; assignmentId?: Id; subjectId?: Id; grantId?: Id; resource?: ResourceRef;
    grantee?: Grantee; parentId?: Id; authorityRef?: Id; sourceRevision?: SourceRevision; roleId?: Id; roleRevision?: Revision; validFrom?: Instant; expiresAt?: Instant;
    changeId?: Id; digest?: Digest; policyRevision?: SourceRevision; evidenceRef?: Id; oldRevision?: Revision;
    newRevision?: Revision; fields?: readonly string[]; reviewId?: Id; dueAt?: Instant; unresolved?: number;
    instructionRef?: Id; removed?: number; retained?: number; held?: number; checkpoint?: string;
    incidentRef?: Id; permission?: string; reasonCategory?: string; assurance?: Assurance }
}
```

Only fields applicable to the event family in the event catalogue are allowed; required references cannot be omitted. A version change requires registered source schema and consumer compatibility review. Event IDs are stable across relay retry; receipt records are separate from event payloads.

## Permissions

Declare the following permissions under authorisation. Scope is exact installation or tenant/group/resource indicated; role labels are configurable except protected owner semantics. Risk floors and effect apply to every entry, including direct calls. The role manager cannot grant themselves or anyone else a permission outside their verified delegation authority.

| Permission | Purpose / action | Resource and scope | Authority / constraints |
|---|---|---|---|
| authorisation.roles:view | Read catalogue, roles, changes and assignments | Authorised tenant/group; own visible scope | Low, view |
| authorisation.role-assignments:manage | Assign, remove, restrict, confirm, review | Exact group and affected assignment | Medium minimum, change; higher affected risk applies |
| authorisation.grants:manage | Create, revoke, inspect and restrict grants | Exact owning group/resource | High, change; exact delegation authority |
| authorisation.group-access:manage | Change defaults and review interval | Group | High, change |
| authorisation.roles:manage | Define, amend, retire and import tenant roles | Authorised tenant root group | Critical, change |
| authorisation.roles:export | Export role definitions | Tenant | High, view |
| authorisation.policy:manage | Change intrinsic access security settings | Exact authorised scope | Critical, change; non-overridable floors |
| authorisation.installation:view | Read installation roles | Domain 2 installation | High, view; privileged assurance |
| authorisation.installation:manage | Appoint/revoke explicit installation authority | Domain 2 installation | Critical, change; invitation/recovery authority |
| authorisation.data:export | Export tenant access records | Exact tenant/groups | High, view; privacy and purpose restrictions |
| authorisation.reports:view | Read access aggregates | Exact permitted scope | Medium, view |
| authorisation.operations:view | Read sanitised health and incident status | Domain 2 installation | High, view; no tenant record access |

Self operations require current verified subject and exact self scope, not unrestricted user lookup. Producer permissions are separate non-human capability-bound trust: catalogue registration, verified source lifecycle, outbox relay, maintenance, privacy/retention instructions and evidence reconciliation each has explicit permitted operation, source, scope, credential audience and expiry. They are not human role assignments and cannot be invoked by browser endpoints or used to mint new grants arbitrarily. No unauthorised impersonation or account switching. Support staff use their own identified, time-limited and attributable resource grant. Cross-tenant administrative delegation is explicit, bounded, revocable and auditable; each target is independently authorised. Provisioning establishes first-owner authority only through the installation's protected initialisation contract, durable state, verified nomination and assurance. Establish a protected installation-owner binding to the initial verified nominee with the exact Domain 2 installation:view, installation:manage, policy:manage and operations:view permissions and other explicitly selected installation administration permissions, never a tenant or infrastructure permission. Accept later owner succession or administrator appointments only from the verified installation governance source with the exact invitation/appointment scope and evidence, not a role label; refuse ordinary removal of the last valid installation owner and restrict exceptional recovery. No permanent bootstrap endpoint or default role shortcut.

### Security, privacy and regulatory requirements

Apply ASVS 5.0.0 Level 2 and applicable Level 3 authorisation, privileged administration, session, access-control, validation, cryptography and evidence requirements; NIST SP 800-63-4/63B-4 (July 2025) informs assurance and SP 800-53 Rev. 5 AC/AU control mapping; WCAG 2.2 AA applies to the optional GUI. The governing Resources register identifies reviewed editions. These are technical baselines/references, not certification. Apply UK GDPR and Data Protection Act 2018 as applicable to personal data, EU GDPR for applicable EU processing, including purpose limitation, minimisation, security and privacy by design, data-subject rights and lawful retention. Legal Compliance and Privacy determine applicable jurisdiction-specific duties and holds; do not infer law or consent from a role. Accountless access and children/representation claims are strictly source-qualified. No universal regulatory approval or statutory eligibility is implied by permission.

Threat model must cover forged subject/resource or procedure evidence, confused deputy, stale and replayed assertions, cross-tenant enumeration via errors/counts/cursors/timing, privilege capture, self-escalation, delegated cycles, role pattern expansion, direct API bypass, source compromise, race/revision changes, hostile imports, service credential misuse, dependency outages, restored revoked access and evidence tampering. Apply strict validation, server-side source trust, current revisions, least privilege, authenticated service binding, CSRF, secure transport, no-store, rate controls and scoped persistence. Protect database and backups with installation-controlled encryption, separate migration/runtime/diagnostic credentials, no client access, no secrets in settings or events. Use approved Cryptographic contracts for canonical digest and authenticated encryption of protected cursors, versioned profile, rotation and compromise response under ADR-0020; no custom cryptography. Authorisation owns no sign-in secrets or application signing key authority. A compromised or unverifiable required integrity control restricts affected operations until reconciled. Export and retention preserve source purpose and minimise disclosure; opaque IDs remain personal data where linkable. Source metadata and evidence have separate lawful retention. Profile controls descriptive identity rendering; never resolve a name solely from an opaque identifier.


## Screens

Headless service and complete typed interfaces are mandatory. Native Nuxt presentation is optional to install, complete when selected; host may embed independently consumable views or disable default pages without disabling core. Use Theme Manager semantic theme and approved UI components. Host selects workspace placement; no navigation entry is itself authority. Default routes below preserve existing route identifiers. Resolve current context before SSR or navigation, discard previous scope on switching/sign-out, no protected state in browser caches. Every read/action uses the same server guard. Shared interactions: loading, empty (confirmed), partial/unavailable, denied, stale/conflict, pending external procedure, committed and uncertain states; preserve input safely when retry is valid, show exact effect certainty, require confirmation of destructive/widening action and digest/revision, no optimistic privilege state. Display step-up only for otherwise eligible action, return to re-evaluation. No names except authorised Profile display. Accessible labels, focus, keyboard/touch, announcements, error association, responsive reflow and light/dark contrast per Presentation Standard/WCAG 2.2 AA; help is contextual, not required for essential instructions.

| Screen / default route | Purpose, information and controls | Public operations and permissions | Help / messages |
|---|---|---|---|
| Group access /groups/:groupId/access | Assignments with role, subject, source, scope, status/expiry; filters, pages, assign/remove/restrict, eligible/default roles, review interval, open changes; preview before confirmation | listAssignments, groupAccess, listChanges, requestChange, simulateChange; roles:view, role-assignments:manage, group-access:manage | authorisation.group-access; access, assignments, defaults, scope, change |
| Sharing /groups/:groupId/sharing | Exact resource/grantee, permission, validity, issuer/parent; create via owner-supplied resource context, revoke/restrict, filters and expiry | listGrants, requestChange, simulateChange; grants:manage and delegation authority | authorisation.sharing; sharing, scope, risk |
| Tenant roles /tenants/:tenantId/roles | Built-in protected and custom roles, permission/risk/rule editor, effective impact preview, import/export, retire, filters/pages | tenantRoles, listPermissions, simulateChange, requestChange, previewRoleImport, importAuthorisationRoles, exportAuthorisationRoles; roles:view/manage/export | authorisation.roles; roles, builtInRole, risk, outcome |
| Change /access-changes/:changeId | Exact immutable target, digest, risk, revision, reason, source policy/procedure reference, qualified progress, execute/cancel/receipt; link to Workflow when required, no local votes | getChange, executeChange, cancelChange, getCommandResult; requester/beneficiary authorised disclosure or roles:view; action permission | authorisation.change; change, changes, changeType, changeState, justification, route, outcome |
| My access /access/me | Own roles, grants, source/expiry, eligibility, explanation and activation/deactivation; context selection, step-up | self, explainAccess, requestChange; S | authorisation.self; person, assignments, scope, reason |
| Access review /groups/:groupId/access-review | Review items and source, unknown/overdue, confirm/restrict/revoke/remediate, unresolved summary, due dates | listAccessReview, openReview, recordReviewDisposition, completeReview, requestChange; role-assignments:manage | authorisation.review; review, assignments, outcome |
| Installation access /administration/authorisation | Explicit Domain 2 roles/appointments, policy settings, restricted status, evidence/relay/recovery indicators; no routine tenant browsing | installationRoles, requestChange, getOperationalStatus; installation:view/manage, policy:manage, operations:view as applicable | authorisation.installation; roles, scope, risk, operations |
| Access reporting /administration/authorisation/reports (or scoped embedding) | Authorised measures, dimensions, period, freshness, partial/unknown and scoped export via Reporting | accessReport; reports:view, separately authorised export | authorisation.reporting; reporting, outcome |

Provide reusable group access, sharing, role editor, change detail, assignment list, review, self-access, justification, scope selector, status/denial/step-up and report components using these operations. Existing public page keys and compatible component semantics retain their meaning. Headless consumers must render equivalent certainty and security states for journeys they expose. Route collision, missing theme or inaccessible required selected component prevents native presentation activation, not headless operation.

### Help and documentation

Publish native help under help/ and source-scoped contextual IDs above through ADR-0011 and the Information architecture. Initial en-GB content, approved locale variants with deterministic fallback, release-compatible and permission-filtered; protected operational procedures must not enter public bundles. No duplication of other owners' procedural guidance; link their approved context where available.

| Context / topic | Audience and access | Required coverage | Locale / contribution constraints |
|---|---|---|---|
| authorisation.self, .denial, .step-up | Current user or public safe help | Meaning of denied/unavailable/step-up, own access, eligible activation, context switch, no automatic entitlement | en-GB; safe public subset only |
| authorisation.group-access, .sharing, .roles | Scoped managers | Role/default lifecycle, explicit scope, conditions, delegation, expiry, revocation, import preview and error correction | Protected, release matched |
| authorisation.change, .review | Requester/reviewer with current access | Intent/digest, independent procedure, execute, cancel, uncertain receipt, access review and remediation | Protected, no hidden authority facts |
| authorisation.installation, .reporting, .recovery | Authorised installation operator/reporter | Domains, scoped appointment, incident restriction, evidence/outbox health, reconciliation, backup restore and report limits | Restricted operational topics |
| Developer CONTRACT.md and technical reference | Consumer/maintainer | Composition, trust/ports, every operation/type/error/event, required providers, secure source metadata, no-procedure and governed paths, revocation/retry, UI embedding and migration | Source-maintained, public contract independently sufficient |

### Internationalisation

```ts
export type AuthorisationMessageKey = `authorisation.${'access' | 'assignments' | 'builtInRole' | 'change' | 'changeState' | 'changeType' | 'changes' | 'common' | 'defaults' | 'error' | 'justification' | 'outcome' | 'person' | 'reason' | 'review' | 'risk' | 'roles' | 'route' | 'scope' | 'sharing' | 'self' | 'operations' | 'reporting' | 'policy' | 'permission'}.${string}`
export type AuthorisationMessages = Readonly<Partial<Record<AuthorisationMessageKey, string>>>
export type MessageParams = Readonly<Record<string, string | number>>
export function formatMessage(key: AuthorisationMessageKey, params?: MessageParams): string
export function resolveMessage(key: AuthorisationMessageKey, locale: string, overrides?: AuthorisationMessages, params?: MessageParams): string
```

Public stable keys: authorisation.error.<ErrorCode> for every code; authorisation.reason.<reason-token> for each listed authorised reason; authorisation.changeType.<ChangeTarget.kind> for every change kind; authorisation.changeState.<AccessChange.state>; authorisation.outcome.<CommandResult.outcome>; authorisation.risk.<Risk>; authorisation.route.<page key>; authorisation.common.<loading|empty|unavailable|denied|stale|conflict|retry|cancel|confirm|step-up|pending|uncertain|committed>. Dots within kind names are literal. Existing compatible keys remain valid. The presentation catalogue also contains all screen-owned labels, hints, accessibility announcements and validation as localised display resources; those internal labels are not callable security identifiers. Hosts may override only registered keys with matching typed parameters. Missing key produces safe en-GB generic fallback and a bounded diagnostic, never raw provider text.

Publish complete source-owned i18n/ catalogue under authorisation namespace, initial en-GB, additional BCP 47 variants and validated host overrides. Retain existing families access, assignments, builtInRole, change, changeState, changeType, changes, common, defaults, error, justification, outcome, person, reason, review, risk, roles, route, scope, sharing; add self, operations, reporting, policy and permission. Each family covers all labels, headings, field instructions, controls, statuses, confirmations, validation, safe errors and accessible announcements for its operations/screens; error family covers every Errors code and authorised reason keys cover the defined reason tokens. Parameters are explicitly typed named values: count (non-negative integer), role/name (authorised bounded display string), duration/expiry (Clock-formatted), scope label (authorised display text), revision (positive integer), reference (safe opaque token only if authorised). No raw provider text or untrusted markup; validate placeholders, plurals, language metadata and direction; fall back to source en-GB after approved locale matching. Clock/locale preferences control dates, elapsed time, zone and number formatting; identifiers, permission names, digests and policy semantics do not translate. Tenant-entered role names/descriptions are authored content, not automatically translated or substituted; Localisation may support explicitly approved content translation without altering authority. Essential accessible labels and error correction work without optional Help.


### Component and client boundary

Target optional exports preserve existing component names and page keys. Scope is resolved server-side; a component prop is never authority. Every component supports disabled/loading/denied/stale/unavailable and emits no optimistic grant.

| Component | Required props (TypeScript) | Events and slots |
|---|---|---|
| AuthorisationGroupAccess, AuthorisationSharing, AuthorisationChanges, AuthorisationAssignments, AuthorisationAccessReview | `{ groupId: Id }` | `changed: CommandResult`, `error: AuthorisationFailure` |
| AuthorisationTenantRoles | `{ tenantId: Id }` | changed, error |
| AuthorisationChange | `{ changeId: Id }` | changed, error |
| AuthorisationDefaultRoles | `{ access: GroupAccess; roles: readonly RoleDefinition[] }` | changed, error |
| AuthorisationChangeNotice | `{ change: AccessChange }` | none |
| AuthorisationJustification | `{ modelValue: Justification; referenceRequired: boolean }` | `update:modelValue: Justification` |
| AuthorisationAlert | `{ error: AuthorisationFailure }` | default slot for safe additional context |
| AuthorisationSignedOut, AuthorisationUnavailable | no required prop | retry for unavailable |
| AuthorisationPersonName | `{ principalId: Id }` | safe opaque placeholder unless authorised Profile display provided |
| AuthorisationSelfAccess, AuthorisationInstallationAccess, AuthorisationAccessReport | `{ scope: Scope }` | changed/error when applicable |
| AuthorisationScopeSelector | `{ modelValue: Scope; scopes: readonly Scope[] }` | `update:modelValue: Scope`; scope change clears results |
| AuthorisationStepUp | `{ requirement: Assurance }` | `reauthenticate: Assurance`; success re-evaluates, no local permit |

`useAuthorisationText()` returns `{ t(key: AuthorisationMessageKey, params?: Readonly<Record<string, string | number>>): string }`; `useAuthorisationRoutes()` returns the validated page path mapping; `useAuthorisationAction()` invokes the typed client action and returns the same Result, not a local decision. Message families and typed parameters above apply. Existing keys maintain meaning; complete key-by-key catalogue is an implementation acceptance requirement.

## Headless surface

### 1 Context and decision rules (AUTHZ-03–07)

Resolve an installation-bound security domain, actor, permission, trusted resource descriptor and effective context before protected access. Domain 1 infrastructure identities are outside this capability. Domain 2 installation administration and Domain 3 application use have separate explicit authority even where a person participates in both. A Domain 2 administrator has no inherent tenant access. Each request uses one authorised context; switching clears previous results and re-establishes authority. Tenant parentage, group ancestry, payment, creation, organisational position and a successful login confer no rights.

An installation resource has an explicit installation scope and no invented tenant or group. A tenant resource has its actual tenant and exactly one owning group; its creator is provenance only. Personal records are resources in the person's permanent personal group; no other actor may act there except through the separately authorised, audited recovery process. Public resources remain under their source owner: an anonymous decision requires an explicitly published permission for public disclosure or action, verified current public eligibility, exact resource and purpose, and applicable safety/privacy restrictions. Public status cannot enable protected administration, general listing or private fields. Accountless guest operations require a verified limited Authentication assertion and current source eligibility (for example Attendance ATT-09); no account, membership or lasting role is fabricated. Scope is restricted to the named resource or occurrence, permitted actions, purpose, expiry and required representation facts.

Evaluate in this order; stop on a decisive refusal and never substitute an allow for unknown evidence.

1. Validate schema, caller trust, source owner, installation, security domain, active context and exact permission/resource type. Reject unregistered or retired permissions. Resolve standing, authentication validity, tenant/group facts and current authoritative resource revision. Unknown protected context refuses access; distinguish confirmed denial from unavailable authority internally.
2. Enforce mandatory restrictions: inactive account or restricted session, isolation, personal-group sovereignty, protected owner role, service/guest limits, revoked or expired rights, current source disclosure constraints and explicit applicable prohibitions. A suspended, paused or ended membership contributes no rights, including reads. A separately valid grant that does not depend on that membership may qualify only if principal standing, tenant and other restrictions allow it. A paused account has no ordinary session authority. No policy or grant overrides a prohibition. A domain may impose additional constraints after authorisation; an access decision never establishes business approval or legality.
3. For an authenticated actor, find at least one effective permit route: active direct membership plus applicable role assignment; explicitly assigned group-and-descendants scope plus active membership at its anchor and verified current lineage in the same tenant; own personal-group role; or current explicit grant to principal or group. Group grants require direct active membership of the grantee group. For an explicitly authorised cross-tenant grant the recipient must have current standing in the separately authorised source context and independently verified target disclosure authority; the resource descriptor always retains its actual target tenant and group. A service identity needs its own active standing and scoped role or grant. For installation administration use a separately issued Domain 2 assignment bound to the actual installation and action; no fallback to tenant roles. For public and guest routes use only the restricted eligibility in the preceding paragraph.
4. Resolve applicable access-rule revisions and predicates. All conditions of a route must match, including presence and type of each fact; missing facts do not satisfy negative predicates. A matching explicit deny takes precedence over every permit in that context; mandatory source constraints take precedence over all rules. An unknown potentially applicable deny or required constraint makes the decision unavailable. Otherwise union the valid permit routes within the one verified scope, without combining fragments of different grants into a broader grant. No implicit inheritance or aggregation across tenants. If none qualifies, deny.
5. Apply the strongest applicable authentication requirement from permission, scope, actor and validated security settings. Defaults: low/medium AAL1, high AAL2, critical AAL2 plus phishing resistance and authentication within 900 seconds. Privileged installation administration requires phishing resistance. A step-up result is not permission: repeat the whole decision with newly verified evidence. Never ask the client to assert assurance. Service and guest proofs have null human AAL (never map to AAL1/AAL2). Only eligible explicitly declared low/medium service/guest routes with independently verified limited credential audience, purpose, active standing/source eligibility and appropriate policy may proceed without human AAL. A required human assurance level cannot be met by those assertions; high/critical require actual human proof. Service identities cannot request, approve or activate human access changes or obtain critical permissions; individually scoped trusted machine lifecycle operations have the separate producer interface in public operations. Break-glass has only the emergency actions established by ADR-0007, with its own identity, passkey-only assurance, no ordinary standing roles, mandatory evidence and review; it cannot browse data or administer roles.
6. Return an allow only for the exact actor, action, resource, scope, verified source/policy revisions, time and obligations evaluated. Report denied, step-up or unavailable separately. The caller enforces remaining domain and procedural obligations. An allow is not transferable, is not a bearer token and cannot authorise later requests. Non-allow has validUntil null; if trusted time is unavailable evaluatedAt is null and no fabricated observation is returned.

Authorisation uses strong current reads of its own effective security state and Clock for every protected decision. High/critical, installation, guest, cross-tenant, access mutation and revocation-sensitive decisions require strong source reads including current session/standing, resource and membership facts. For ordinary low/medium decisions only, a source may supply an explicitly qualified snapshot no older than 30 seconds, measured from authoritative observation, provided no known invalidation exists. Use shorter remaining validity if supplied. Session revocation and account restriction require current verification, not an unexpired stale session claim. Never cache an allow across requests. A visible-scope result expires at the earliest applicable source validity, grant expiry or 30 seconds; high/critical scopes are single-operation only. Consumers must enforce scopes before protected data retrieval (ADR-0006); a resource owner may resolve minimal security metadata through a restricted authority path, not read/disclose protected content to discover whether it is allowed. Recheck each protected result and every sensitive side effect against current facts. Bind mutating operations to the exact source revision and revalidate at the commit boundary; on revision change, ownership transfer or loss of freshness, refuse and repeat safely. A long-running operation reauthorises each separately protected stage and final delivery; already disclosed data cannot be recalled.

### 2 Permission catalogue, role and access-rule semantics (AUTHZ-05, 07, 09)

Register versioned permission declarations by authenticated source owner at composition/approved activation. The stable name is resource:action; the declared resource type is the resource portion and must match the trusted descriptor exactly for that owner; resource consists of lower-case hyphenated segments separated by dots, action is snake_case, maximum 128 characters. Each declaration has description (1–500 characters), risk (low, medium, high, critical), effect (view or change, default change), permitted scope kind(s), public/guest eligibility (default false), delegation eligibility (default false), whether the protected group owner may delegate that exact resource permission (default false), supported typed resource facts and any stronger assurance requirement. No registration from ordinary browser input. Identical definitions are idempotent; conflicting owners or semantics prevent activation. Retiring a permission removes its effect immediately; preserve historic references. Compatible descriptions may change without altering meaning; changed security semantics require explicit compatible migration, review of affected roles and a new effective revision.

Roles have an identifier unique within their installation or tenant namespace, meaningful name and optional description, ordered revision and permission rules. Retain built-in identifiers owner, administrator, member and viewer. Owner follows Identity's verified ownership and cannot be manually assigned, removed, made a default or widened into another domain. The owner template permits ordinary operations, explicit Authorisation management permissions and exact owner-delegable resource permissions declared by their source. The owner may administer assignments in the owned group within its verified authority; a delegated manager requires an explicitly scoped assignment/delegation mandate and may not extend its scope. Administrator permits ordinary operations and explicit grant management, member permits ordinary view/create, viewer ordinary view; all remain subject to scope, risk, actual registry, standing and other constraints. No superuser. Built-in wildcard expansion covers only registered low/medium permissions; high/critical permissions require exact explicit names and assurance. A role's delegable exact permission must be declared eligible by its source. A holder may grant it only within their verified delegation mandate. For new roles, snapshot wildcard expansion against the catalogue revision; a newly registered permission is not silently inherited, and an explicit governed role revision is necessary to expand it. Preserve existing wildcard meanings for the accepted migration snapshot. Roles cannot reference another role; there is no recursive role inheritance.

A rule has effect permit or deny, a delegable flag (default false, valid only on an exact permit for a resource permission; never on owner or installation-management permissions), an exact permission or bounded pattern (resource:*, *:action, *), and zero or more conjunctive conditions on declared resource facts or creator provenance. Operators: equals, not-equals, in, not-in; compare exact typed scalar values, never coerce; operand may be a declared scalar/list or the current principal reference. No arbitrary code, regular expressions, unbounded expressions, network calls or generic policy interpreter. Denies may name high/critical permissions exactly; no pattern silently broadens authority. Validate rule types against the catalogue, maximum 256 rules per role, 16 conditions per rule, 64 list values per condition. Conflicting permits and denies resolve per Context and decision rules; an unknown deny fails closed. Scope and exclusions cannot be bypassed by a grant. This bounded attribute support is sufficient; general relationship graphs and external policy decision engines are outside scope. Domain facts such as verified age or representation may be declared where necessary, but their source retains authority and their values are not copied to role storage.

Authorisation owns intrinsic access rules, role/default settings and the effective decision; Policy owns organisational governance rules. Publish the supported facts (actor kind, current scope, proposed change kind, target risk, affected subject, whether widening or revoking, requested duration and revision) and admissible procedural-condition outcome for access changes, not a duplicate policy engine. Apply ADR-0018: no procedure is imposed merely by risk classification. Confirmed absence of a binding condition permits immediate authorised execution. Required procedures use independently verifiable current Policy evaluation and Workflow completion evidence (public operations), never a locally invented approval route, mandatory delay or pending vote. Invalid or unavailable required policy or evidence refuses the affected change.

### 3 Roles, assignments, delegation and access changes (AUTHZ-03, 06, 09, 11)

| Function / state transition | Trigger and preconditions | Behaviour and invariants | Result and certainty |
|---|---|---|---|
| Define/amend/retire role | Authorised tenant or installation role manager, expected revision and current policy | Validate scope, permission meaning and delegable authority; simulate affected assignments, report widening before confirmation; reject privilege escalation. Protected owner role immutable. Retirement immediately withdraws affected rights; replacement never automatic. | Committed role revision or refused/conflict; attributable event |
| Assign/restrict/unassign | Current scoped manager, active eligible target, exact role revision, membership/standing facts | Bind assignment to principal, scope, originating authority, optional expiry and eligible flag. A manager cannot assign themselves, confirm their own assignment, grant more than their bounded authority or remove protected last-owner authority. Explicit descendant assignment is critical and same-tenant. Role restriction/removal ends dependent rights immediately. | Assigned, restricted, revoked or unchanged, with revision |
| Default roles | Group manager, current group and eligible role | Set member/guest defaults or null; guest default never high/critical; defaults apply only to subsequently confirmed memberships, not retrospectively without an explicit governed change. Source membership event is idempotently processed by Authorisation; host does not implement mapping. | Updated defaults; each assignment has provenance |
| Synchronise protected owner role | Verified Identity owner establishment/withdrawal event or qualified reconciliation | Compare actual source version and standing; derive only protected owner binding, never grant ownership. If source is unavailable, do not enable owner access. Reject ordinary mutations of the owner role. | Applied, duplicate, stale or unavailable |
| Eligible activation | Holder requests own eligible assignment, valid standing, required assurance and applicable procedure | 5–480 elapsed minutes, capped by assignment and parent authority expiry; no self-created eligibility or simultaneous overlapping extensions. Recheck all authority at activation; deactivation/expiry ends elevation independently of maintenance. | Active-until, refused or awaiting external procedure |
| Create/revoke grant | Verified resource owner descriptor, explicit grantee, exact permission(s), issuer authority and current resource revision | Require grant-management and explicit ability to delegate each right for the exact resource. Grantor must hold a live route that permits delegation, not just a matching role label. No self-grant; independent grants must be explicitly marked as such and permitted by standing and scope. Resource-bound; no wildcard grants. Revocation cascades through derived descendants. | Committed grant/revocation or refusal; exact affected scope |
| Delegate | Parent grant allows onward delegation, actor is active and qualified | Child is a strict subset of parent permissions, scope, duration and delegation limit; maximum three links from the initial grant, no cycles, no widening, no delegation by guest or emergency actor. Require authority of all ancestors at evaluation. | Linked grant or refusal |
| Cross-tenant/installation access | Explicit separate target-scope authority, permitted target owner and source, qualified assurance, risk and expiry | Default off. Enable only for exact resource/operation with independently verified target scope, target authority and both parties' applicable policy; critical assurance, no implicit parent/child access, no onward delegation. Never allow general cross-tenant roles or public exposure; no cross-installation internal grants. | Scoped, expiring grant/decision or refusal |
| Record access change | Validated requested intent, actor, beneficiary, target revision, justification, unique command | Calculate highest affected permission risk and immutable digest, resolve applicable policy. Apply directly when no procedure is required; otherwise record only the immutable proposed operation and its source request/evidence references. Workflow holds the procedural state. | Committed, awaiting-procedure (qualified external status), refused or uncertain |
| Execute/cancel change | Current authorised actor, matching digest, expected revision, applicable evidence | At execution recheck permission, standing, assurance, source/target revisions, policy applicability, procedure completion and replay constraints. No requester/beneficiary may become authorised by the change being evaluated. Cancel uncommitted intent; notify procedure owner if applicable; no cancellation of a committed change (use separate revocation/correction). | Committed once, cancelled, expired, conflict, denied or uncertain |
| Review access | Scoped reviewer opens a bounded snapshot or due review | Show active/eligible/inactive assignments and grants, expiry, source, scope, last confirmed time, missing facts and reasons; permit confirm/restrict/revoke via guarded commands. Review confirmation records observation, never extends expiry or creates authority. Close with disposition of each item and unresolved items explicitly reported; reopen via a new version. | Attributable review, remediation references, overdue status |

Set default grant duration to seven elapsed days, maximum 30 days for ordinary grants and 24 hours for external/privileged support grants; allow shorter expiry and tighten by policy. Role assignments may be indefinite only where the active membership and role justify it; eligible elevation always expires. A resource owner can withdraw disclosure before grant expiry; moving ownership invalidates grants tied to the old group. A parent authority loss invalidates all derived grants immediately even if reconciliation is delayed. Prevent accumulation by validating the complete effective scope and the grantor's authority for every change, including bulk import, default changes and service calls. Intrinsic anti-self-escalation and current-authority checks are distinct from organisational procedural separation of duties, which follows applicable policy.

A request intent is immutable once recorded; allowed owner states are recorded, committed, refused, cancelled and expired, with uncertain outcome reconciled against the command record. Awaiting external procedure is a derived status, not a locally managed approval state. A security revocation or expiry never waits for a maintenance job or stale workflow approval; urgent containment follows the relevant authorised incident/owner procedure, not a self-appointed bypass.

### 4 Logical information model

All owned records use explicit installation scope; tenant-owned records also carry actual tenant and owning group. Installation records carry installation authority scope and no fabricated group. Identifiers are opaque: principal, group, tenant, role and resource references follow the issuing owner's public contract; existing identifiers of up to 128 safe ASCII characters remain accepted where compatible. New owned record, command, event and correlation IDs are UUIDs generated through the approved public identifier contract or platform-compatible approved generator. Revisions are positive monotonically increasing integers per owned record/stream; expected revisions must match. Instants use Clock's canonical UTC interchange and millisecond precision; periods are half-open [start,end), days mean elapsed 24-hour days. An invalid or future authentication instant never qualifies. All records are restricted security information, including pseudonymous personal identifiers. No credentials, contact details, arbitrary free text or domain record bodies are stored.

| Field | Type | Required / cardinality | Meaning, authority and constraints |
|---|---|---|---|
| Common record envelope | ID, installation, scope kind, tenant/group if tenant, revision, created/updated instants, source actor and correlation | 1 each except conditional references | Owner scope, version and attributable provenance; actor is qualified person/service or explicit system producer |
| PermissionDefinition | Owner, name, description, risk, effect, scope kinds, public/guest flags, delegation eligibility and owner-delegable flag, typed fact declarations, assurance floor, revision, status | 1 each; facts 0..64 | Source contribution; effective catalogue is installation-owned; active/retired, no conflicting names |
| AccessPolicy | Scope, security setting values, rule references, effective interval, revision, provenance, status | 1; optional end | Intrinsic access policy only; validated effective revision, superseded/retired history; governed policy references not copies |
| RoleDefinition | Role ID, name (1–128), optional description (≤500), built-in flag, rules, catalogue revision, scope, state | 1; 1..256 rules; optional description | Active/retired; no custom built-in identifier; rule comprises effect, delegable flag, pattern and typed conditions (Permission catalogue and role semantics) |
| RoleAssignment | Assignment ID, subject, role ID and revision at issue, anchor group or installation, scope (group, group-and-descendants, installation), membership or protected source reference, validity, eligible flag, activation interval, state, confirmed instant, issuer | 1 each except conditional membership/end/activation/confirmation | Live effective role revision re-evaluated; active/eligible/restricted/revoked/expired; membership pause/suspension derives inactive state rather than duplicating Identity |
| Grant | Grant ID, issuer, grantee kind/principal or group, resource type/ID/owner/revision at issue, exact permission set, validity, onward-delegation flag (default false), standing/membership dependency or explicitly independent source, parent grant, remaining delegation depth, status, purpose code | 1; 1..64 permissions; optional parent | Active/restricted/revoked/expired; owning-group binding, source version and provenance; cross-tenant target separately recorded |
| GroupAccess | Group reference, member/guest default role IDs or null, review interval days or null, last review reference, revision | 1 each, nullable values | Defaults member/viewer; default review interval 90 days, null only where applicable policy permits; tenant root authority supplies scope |
| AccessChange | Change ID, command ID, requester, beneficiary if applicable, kind, exact target and expected revision, reason code/reference, risk, digest/profile, applicable policy revision, procedure/evidence reference if required, created/expiry/committed times, state, result reference | 1 each except conditional fields | Immutable intent; expiry 7 days unless shorter source evidence validity; safe reason/reference only; no procedural votes or delays |
| AccessReview | Review ID, reviewer, scope, snapshot revision/as-of, due/opened/completed times, reviewed item references and dispositions, remediation references, state | 1; items bounded and paginated; completion optional | Open/completed/overdue, successor review rather than overwrite; no authority granted by review |
| CommandReceipt | Command ID, actor/producer, scope, canonical input digest, expected revision, outcome, resulting record/event reference, recorded instant | 1 each; result conditional | Durable idempotency and reconciliation; conflicting reuse refused |
| Outbox and intake checkpoint | Event ID, source schema/revision, stream sequence, scoped record/action, occurred/recorded instants, correlation/causation, safe payload, relay/receipt state; source stream and last applied revision | 1 each; receipt optional | Transactional origin event; ordered per stream, duplicate-safe input; transport receipt distinct from Audit |
| Evidence obligation | Event reference, capture tier, applicable evidence definition/revision, custody receipt or pending/unconfirmed, last reconciliation | 1 each; receipt conditional | Source obligation tracking, not duplicate Audit evidence custody |

| Relationship | Target model / owner | Cardinality | Integrity and lifecycle rule |
|---|---|---|---|
| Subject, membership, group, tenant, owner standing | Identity | 1 or conditional per above | Public identifiers only, current authority verified; no cross-schema foreign keys |
| Role assignment/default | RoleDefinition | Many to one | No assignment of retired/unknown role; role changes and retirement invalidate dependent rights |
| Grant resource and issuer authority | Domain owner; assignment or grant route | Many to one | Verify source revision, scope and parent lineage; remove derived authority when source ceases |
| Change, review and receipt | Relevant owned record(s); Policy/Workflow references | Many to one/many | Preserve exact revision and outcome; never reuse procedural evidence for another operation |
| Event | Committed record revision or selected security attempt | Many to one | Immutable ID and sequence; no transport-generated business facts |

Use the owner-controlled relational schema named authorisation, scoped durable PostgreSQL-compatible transactions through a host-supplied port. The schema includes these logical entities and migration state; no private cross-artefact reads/writes. Effective decisions, visible scopes, simulation, report projections and external source facts are transient or derived, not authoritative records. Enforce unique scoped IDs, non-overlapping effective revisions and valid role/grant relationships; protect every tenant-owned query with authorised tenant and group constraints and defence-in-depth row isolation. No direct browser storage of protected state.

### 5 Consistency, lifecycle and recovery (AUTHZ-04, 12)

Commit authoritative change, receipt and corresponding outbox events atomically. Serialise competing mutations to the same scope/record, including grants, role revisions, owner synchronisation and import. Require expected revision and unique command ID; repeated identical input returns the original committed outcome without new effects; a reused ID with different input is conflict. An indeterminate commit or timeout after submission is uncertain until the receipt is queried. Never report failure as proof of no commit. Consumers retry only with the same ID where safe.

Consume Identity standing, membership, owner, group/tenant lifecycle and hierarchy facts; Authentication session/standing revocation; and domain resource withdrawal/transfer facts via verified current source reads and authenticated lifecycle input. Reconcile duplicate, out-of-order and missing source revisions; a gap suppresses affected derived rights until current source state is established. Event delivery is an optimisation for invalidation and synchronisation, never the security authority. Reconcile missed events using source snapshots/checkpoints; do not regrant from replay of a superseded event. Expiry and effective revocation are checked during every decision. Maintenance every five minutes, bounded 500 records per batch (maximum 5,000), processes expired intents/assignments/grants, overdue reviews, source reconciliation and eligible retention; overlapping runs use scoped claims and idempotent receipts, timeouts release claims safely. A missed run resumes from durable progress; no expiry is postponed. Expose counts, next checkpoint, remaining/unknown work and failure state. Scheduler may invoke the typed operation; no dependency on scheduled timing for access validity. Notification requests are scoped events for current eligible recipients, not delivery proof or approval.

Provide scoped subject and tenant exports and a versioned role document (format nuxt-layers.authorisation.roles, canonical UTF-8 representation and approved digest/profile). Export includes scoped record revisions, IDs, applicable lifecycle, provenance and source checkpoint, excludes other subjects' protected facts unless independently authorised. Role import validates format/version/digest, tenant, registry and every proposed change; preview defines additions, amendments and retirements, not implicit deletion of omitted roles. Confirm with expected target revision and normal authority/procedure checks; atomic within one tenant and bounded batch (500 roles), no import of owner roles, grants or external identities by implication. Conflicts are explicit; reject all if any validation fails. External system integration is optional via Integrations using explicitly mapped source identity, owner, scope and version; imported roles are proposals to local authority, not live external decisions. No automatic external identity/role mapping or external policy engine (AUTHZ-10).

Apply Privacy and Legal Compliance instructions to subject erasure, group/tenant disposal, retention and holds. Immediately remove effective rights for a closed/departed or disposed source; preserve only lawfully retained, minimised history and qualified evidence. Erasure/export is a separately authorised operation bound to exact scope and purpose. Remove active assignments and grants, dependent delegations and pending intents; retain restricted minimal command/evidence provenance only if lawful; return counts, disposition and residual hold/backup limitations. Group disposal retires its defaults, assignments, grants and review records, not Identity's group; tenant disposal additionally retires its roles and records. Do not delete evidence in Audit. Default source change/review history retention 730 days, outbox 30 days after all required handoffs/receipts, operational receipts at least 30 days and longer for live referenced records. Configuration may lengthen within applicable lawful limits or shorten under qualified documented policy and retention review. Unknown hold or outstanding evidence blocks destructive disposal but not revocation. Apply approved deletion within 30 days of confirmed eligibility; backlog or hold is explicit. Backups have a documented maximum 90-day expiry subject to approved lawful hold; restore in restricted mode, reconcile latest source standing, revocations, policy, disposal tombstones and event checkpoints before serving ordinary decisions. Restore never resurrects withdrawn rights. Host owns independent encrypted backup and recovery; Authorisation supplies owner-consistent export/reconciliation. Require measured recovery target ≤4 hours for the reference workload and zero loss of acknowledged security changes under normal failover; if a restored historical backup cannot establish current state, remain restricted rather than claim zero data loss.

### 6 Capacity and reliability

Bound all inputs before work: request body ≤256 KiB (role import ≤1 MiB), identifiers ≤128 characters, attribute count ≤64 with values ≤256 characters, list page default 50 maximum 200, decision batch maximum 100, group scope page maximum 1,000, direct membership/lineage processing paged with maximum lineage depth 64 and no silent truncation. A request exceeding a bound is refused or returns explicitly incomplete scoped continuation, never broadens access. Protect against abusive repeated decisions, expensive policy evaluation and enumeration with per-actor/tenant/service quotas, default 60 management requests/minute and 600 decision requests/minute per trusted service scope, independently bounded shared workload. Allow validated host capacity adjustments without weakening isolation or security floors.

Reference acceptance workload: 100 tenants, 10,000 principals, 100,000 assignments and 20,000 grants; 100 decision requests/s for 15 minutes with 20 concurrent management/query requests; p95 single decision ≤150 ms, p99 ≤500 ms including local real providers; p95 page/guarded change excluding external procedure ≤1 s. Decision deadline 2 s, management deadline 5 s, maintenance batch 60 s; timeouts refuse or report uncertain, not a synthetic allow. Separate interactive decision capacity from bulk and maintenance work. At limit shed work safely with retry advice, no unbounded queue. Horizontal instances share durable state; no correctness depends on process-local lock or cached permit. Measure directory/provider latency separately without excluding it from end-to-end acceptance. Report unavailable authority and dependency health, not false empty lists.


## You will hit this


Initialise independent source contracts, validate catalogue/settings and schema, run authorised migrations with owner-only migration credentials, reconcile source revisions, required evidence and durable state, then declare readiness. Reject operations until their required providers and installation context are ready. On shutdown refuse new work, drain bounded transactions, persist checkpoints, release claims/connections owned by this capability; host owns provider lifetime. Rolling upgrades use compatible schemas and event versions, expand/migrate/contract only after old instances are retired; refuse incompatible mixed versions, preserve command receipts, historic evidence and revoked rights. No downgrade re-enables retired permissions. Public contract changes follow ADR-0008; version incompatible behaviour explicitly with migration and unchanged-consumer acceptance where applicable. Existing approval-state records migrate to immutable change/outcome references; pending cases cannot be automatically approved. Paused-role permissions and unqualified broad external grants are restricted before upgrade activation. Explicitly reconcile wildcard expansion and existing delegated scope; unresolved mappings remain restricted.

Health reports distinguish ready, degraded optional integration, restricted affected scope and unavailable required authority; include last current source checkpoint, decision latency/outcome by risk, rate limits, evidence/relay lag, overdue reviews and migration/recovery status. No protected record content in general health. Operator intervention uses scoped public commands; escalation to infrastructure only for provider faults.

Use the selected infrastructure catalogue, connection schema and acceptance register. The Docker Desktop development profile declares application PostgreSQL 18 with distinct owner migration, runtime and diagnostic connections; use no bootstrap credential, private Temporal database or unrelated network. DB-01 owner-level scoped roles, migrations, isolation and logical/PITR recovery apply; APP-02/03/04 are integrated backup, monitoring/time and restart/recovery obligations under their owning parties. UTC-01 applies to the selected trusted time provision. Declared resources are not accepted operational readiness. No S3, Temporal, search extension or external policy engine is required directly by Authorisation; optional scheduling/transport are through their owner contracts. Independently managed installations use exclusive environments and security authorities. Production connection availability must be established through the selected catalogued environment, never inferred from development.



### Provider contract reconciliation and migration

The following are Authorisation-owned receiving and outgoing mappings. The provider owns the facts, evidence, revisions and its actual callable interface. A mapping is complete for independent target implementation when its inputs, qualification, absence/failure behaviour and output are specified; an unavailable provider may be represented by an explicitly isolated conforming test double. Neither a target contract nor a structurally compatible legacy interface establishes an accepted operational binding.

| Provider / current public contract | Authorisation-owned mapping and qualification | Refusal / operational acceptance |
|---|---|---|
| Identity contract 1: `getIdentityDirectory().resolveActor(identityId, { consistency: 'strong' })`, `describeGroup(groupId, { consistency: 'strong' })`; `getIdentityAccessGovernance().describeGroup({ groupId, identityId, correlationId })`, `isOwner({ identityId, groupId })` / `countOwners({ groupId, excluding })` | Map identity ID to principalId, direct membership status, group hierarchy and exact tenant/owner facts into standing/group/memberships/governance. Read only the documented independent queries; null means not found, exception unavailable. Establish actual installation binding, source revision/as-of/valid-until and independently qualified appointment; never derive standing from role or reconstruct missing lineage. | Legacy queries do not establish all target revision, appointment, paged membership or commit-guard semantics. Return unavailable for the affected source fact rather than mint revision or use receipt time as source freshness. Updated Identity/IAM binding is subsequent operational acceptance, not a prerequisite for implementing this receiving interface. |
| Authentication target 2 (implemented v1): `getAuthenticatedPrincipal(event)` / `requireAuthenticatedPrincipal(event, requirement?)` → AuthenticatedPrincipal | Validate current session/token at source, installationId, opaque principalId/sessionId, authenticatedAt, phishingResistantAt, expiresAt, assurance and standing; bound exact request scope independently, not from session claims. Preserve epoch/identity/policy as qualified opaque composite revision (no numerical comparison). For service require service owningGroupId, credentialId, audience; no human AAL. For guest require source/eligibilityRef, exact guest tenant/group/resource/purpose/operations and independently current source eligibility. Independently verified emergency assertion only via ADR-0007, never reinterpret normal principal. | Null/expired/restricted session denies ordinary access; provider fault unavailable. Missing target provenance, service/guest/emergency fields or current session validation fails closed. No v1 remembered-device elevation or conversion of machine proof into AAL. |
| Clock compatibility 1, contract 1.3: `createRequiredClock(provider, settings?)` / `now()` from /core | Adapt required now(): string; use canonical Clock parse/compare/elapsed functions; infrastructure-qualified time assurance separately supplies validUntil and observation. Canonicalise to UTC millisecond without rounding an expiry later. | Clock errors/invalid reading or missing current Infrastructure assurance refuse affected operations; do not infer synchronisation from a valid clock value. |
| Error Normalisation 0.1.0: `normaliseError(raw, inputCode, catalogue, context?, disclosure?)` | Use schemaVersion 1, source authorisation, revision "5", exact listed code as inputCode; code authorisation.<code>, matching category, messageKey authorisation.error.<code>. Map no-effect to rejected (or cancelled), committed to committed, unknown to uncertain. Retry no for confirmed security/validation refusal; conditional for assurance, conflict, procedure, evidence, rate-limit, unavailable/uncertain and internal failures. Only default public projection or explicitly qualified publicCode/field; map authorised result to local HTTP code vocabulary. | Unknown or invalid catalogue yields generic internal-error/unclassified, never raw exception or successful permission. Catalogue validation failure prevents readiness. |
| Cryptographic target 1: `generateDigest({ ...request, content })`, `verifyDigest({ ...request, content, expected })`, `validateProfile`, `encrypt`, `decrypt`, `encodeValue`, `decodeValue` | For sha256-v1 pass exact canonical UTF-8 bytes as content kind bytes; Request binds ownership, context (installation, source authorisation, exact purpose/scope/resource and tenant/group), current policy, authority and controls. Convert Digest version/profile/algorithm/bytes to version 1 and lower-case hex; on verification reconstruct exact Digest kind digest, algorithm SHA-256 as defined by provider, and bytes. Only success/valid proves integrity. For cursor select authorised authenticated-encryption profile with independently supplied key provider, exact scope, expected binding in additionalContext and authorised policy; use provider encode/decode wire, not home-grown encryption. | Retired-for-create profile, missing key/custody, invalid/indeterminate result, wrong context or mismatch refuses; historical read only if independently allowed; no custom crypto. Provider target acceptance remains external. |
| Audit target 1: `createAuditIntake({ audit, resolveClaim })`, `submit(event, assertion)`, `reconcileReceipt(event, { sourceEventId, assertionFingerprint })` | Register source definitions for listed event types with exact permitted facts, risk/capture tiers; map eventId to sourceEventId, registered type/version/action, exact resource ref, outcome, occurrence/observation time, revision/sequence, correlation/causation and approved minimal facts. Audit resolves actor/producer/scope from independent trusted source context, not assertion fields. The receiving adapter computes and persists the exact Audit assertion fingerprint using Audit's documented canonicalisation, not a digest of the raw source event; the first durable attempt and subsequent retry must use identical assertion bytes. Retain stable assertion fingerprint. Map only accepted receipt (including duplicate accepted) with matching sourceEventId, evidenceId, sequence, expected scoped assertion and qualified receipt time to confirmed. Pending/rejected/uncertain/unavailable remain distinct; retry/reconcile exact ID/fingerprint. | No checkpoint on pending, unknown or mismatch. Audit receipt is custody, not permission, procedure approval or proof of effect. Capture before applicable critical release; no recursion through Audit view access. Separate actual outcome event. |
| UUID Generator (published target contract 1) | Required receiving port returns approved canonical lowercase UUID for each newly owned event/record/command identity. Existing UUID remains stable through retry; check syntax and local uniqueness before effect. | Use the published `generateUuid` root export through the existing receiving port; no direct randomness or guessed algorithm. Missing qualified binding prevents generating new IDs. |
| Configuration contract 1: `getConfiguration({ tenantId?, groupId?, keys?, visibility: 'server' })` | Register Authorisation settings with owner/version/source-owner validator. Read exact scope/keys by independent trusted provider path; map effective values + per-key revisions/provenance/qualification to QualifiedSettings, preserve external revisions. Validate floors on activation and recheck before decision; baseline values only if no applicable governed requirement. | Legacy unverified values, incompatible revisions, or reciprocal protected access cannot qualify. Configuration owns storage, Authorisation owns security semantics. |
| Policy and Workflow (root contracts unavailable) | Resolve independently applicable policy against immutable change facts (scope, actor/beneficiary, kind/risk/effect, exact revisions, duration, digest); confirmed absence is `not-required`. Required procedure returns pending reference until qualified completion binds the exact command ID, digest, scope, policy/procedure revisions, participants and expiry. On cancel publish the source outcome; Workflow owns any procedure cancellation. | Unknown applicability, stale policy, missing/mismatched/expired/replayed completion never authorises execution. No local approval, vote, delay or invented provider operation. |
| Privacy / Legal Compliance (root contracts unavailable) | Qualified applicability, disclosure constraints and exact subject/scope/purpose disposition instruction with provenance/expiry; independently identify holds and lawful retention. | Unknown applicable restriction denies affected disclosure/destruction; suppress revoked access immediately regardless of hold. |
| IAM Integration (legacy root contract), resource owners | Wire accepted source bindings and derive shared caller/decision interfaces once; resource owner resolves exact minimal descriptor and independently rechecks domain invariants before effect/release. Consumer passes its source registration, scoped service authority, actual resource reference and intention. | Legacy approval/role wiring is not target; no new coupled IAM module import. Missing provider fields or trust refuse; no private schema access. |
| Message Queue current contract: `composeMessageQueue(options).handoff` | Optional delivery adapter transmits only immutable committed outbox fact and trusted source claim; verify exact stable event ID and accepted or duplicate custody before checkpoint, distinct from Audit. | Retain pending on refusal/unknown, retry same ID; no queue outage permits stale role or postpones revocation. |
| Profile contract 2: `lookupProfileDisplayNames({ viewerId, subjectIds, groupId?, purpose: 'administration' })` | Optional presentation only; exact authorised context, bounded ≤200 subject IDs, preserve Profile disclosure/redaction, never use display name for authority. | Missing/denied/unavailable displays opaque placeholder without leaking identity. |
| Attendance target 1, and domain owners | Guest eligibility from independent source; scoped resource identity, exact purpose/action/expiry/withdrawal status matched to verified guest claim. No Attendance-owned permission. | Guest mode refuses if source or Authentication binding cannot qualify; normal resource access independent. |
| Theme Manager / UI current root contracts | Optional native presentation uses effective semantic theme and shared components only; validate selected UI dependencies, no duplicate theme. | Disable selected surface if binding not compatible; headless remains usable. |
| Other conditional sources: Scheduler, Reporting, Notifications, Help, Localisation, Logging, Caching, Verification, Integrations | No direct mandatory integration. Scheduler may call same owned task handler; Reporting consumes guarded accessReport; notices consume scoped source events; help and localisation consume source resource contributions; logging consumes minimised diagnostics; Caching only qualified immutable/short-lived inputs; Verification supplies qualified source facts; Integrations submits owner-scoped proposals. Use only published owner interfaces once available. | Unsupported optional mode remains disabled. No alternative authority; no fabricated provider signature or bypass. |

#### Authorisation-side binding rules

At composition verify the installation, service owner, operation audience, expiry and provider compatibility per selected mode. Publish service handles through a binding established once by the composition root; obtain authenticated resource-owner or producer authority through the supplied verifier before returning a scoped service handle. Recheck producer scope, authority and current time for every call (source queries are independently trusted reads, not recursively authorised management operations). Never make a single host-wide unrestricted service handle available to all modules. The documented receiving types are sufficient to build fixtures even if a source owner cannot yet supply those facts. Missing mandatory provider means the affected operation or composition is unavailable; optional absence is allowed only where independently confirmed not applicable. A provider returning an empty/null value cannot establish non-applicability. Unknown policy/evidence is not confirmed absence.

The shared ADR-0012 adapter uses `decide(caller, action, resource)` with trusted request purpose and correlation attached by the bound invocation context; it unwraps only a successful allow. All other results map to allowed:false, distinguish deny, step-up and unavailable by safe reason, and never throw an accidental permit. Caller scope and assurance come from source-verified assertions, never user input. Domain consumers must use the same issuing capability-approved permission identifier; where a current provider uses a dotted identifier and Authorisation's accepted grammar uses colon operations, register an explicit owner-qualified mapping at composition, one-to-one and reviewed with owner, never guess or normalise ambiguous names. Until resolved, unregistered names deny.

Version 4 and target 5 are incompatible. Explicitly migrate pending changes to immutable intent and external reference; restrict paused rights and unqualified external grants; reconcile wildcard registry snapshot, durable records, command IDs, producer authority and evidence before reactivation. Existing implementation, package.json and nested maintainer documents remain version 4 evidence. No target exports are claimed available. Source-owned future delivery, actual interoperability and G2–G4 evidence are separate from documentation acceptance.

### Substitutes and independent verification

A contract-conformant substitute implements the same service, composition types, strict schemas, permissions and result semantics. It has deterministic qualified Clock, source snapshots and controlled revision/availability, isolated durable-state model and stable command receipts, scope-bound permission registry, roles/assignments/grants, policy/evidence fixtures, event/outbox ordering, expiry and recovery transitions. Exercise the same HTTP/client projections; simulate uncertainty (committed with lost reply and not committed), provider failure, invalid or replayed evidence, stale/duplicate events, lifetime and cursor expiry, conflicts and cancellation. No production installation may select a substitute, fake custody, mock identity or a memory fallback. Mock integration is evidence only of contract use, not of real persistence/provider compliance.

### Acceptance criteria (AUTHZ-13)

The following are acceptance conditions, not execution evidence. Apply all governing G2–G4 gates and the Artefact Definition. G1 requires owner approval of the conceptual specification, descriptor and index; implementation and provider readiness remain distinct.

| Gate | Outcome / requirement reference | Acceptance condition |
|---|---|---|
| G2 | Complete public and internal ownership (ownership, settings, composition and public operations) | Every intended operation, type, permission, route, event, configuration, message and applicable resource contribution is implemented and mapped in the owner's contract; no private consumer imports, legacy approval engine, unguarded mutator, placeholder or duplicate IAM authority. |
| G3 | Independent composition (AUTHZ-01/02) | Independent minimal consumer integrates from root CONTRACT.md alone through one composition operation within 50 capability-specific lines; headless core runs without Nuxt UI, external policy engine, optional transport/logging/help; required missing resource refuses; optional enabled modes demonstrate complete behaviour. |
| G3 | Resource decisions and precedence (Context and decision rules–2.2) | Allow only exact scoped route; deny wildcard high/critical, missing typed facts, explicit deny overriding grant, unknown potential deny, unknown permission, public/private mix, creator and hierarchy alone; step-up repeat succeeds only if current otherwise-permitted route; ordinary and critical service cases follow limits. |
| G3 | Multi-user/domain/tenant isolation (decision rules and permissions) | Concurrent different actors and contexts cannot read, count, infer, mutate or reuse scope/cursor/grant across personal groups, tenant trees, group trees, installation domains or installations; authorised explicit cross-tenant grant limited to exact target/expiry. Domain 1 cannot use application authority and Domain 2 has no inherent tenant access. |
| G3 | Revocation and concurrency (AUTHZ-03/04/06) | Pause/suspension/end removes all membership-derived rights including reads; independent grant only if valid. Critical changes observed on current strong reads; ordinary source staleness ≤30 s, no stale allow after known invalidation; expired/withdrawn authority refused without maintenance. Ownership transfer, session revocation, same-ID retry, conflicting mutations and revision change before commit fail safely; no double effect. |
| G3 | Roles, grants and access reviews (Roles, assignments, delegation and access changes) | Protected owner unchanged by ordinary requests; defaults only on qualified membership, no self-escalation or wildcard widening; bounded eligible activation, parent/child grants and revocation cascade; review observes current scope, records qualified dispositions without extending access; overdue review and maintenance recover idempotently. |
| G3 | Procedure separation (ADR-0018) | Authorised single-owner no-procedure operation executes immediately without Workflow. Required procedure with independently verified exact evidence executes once; direct typed/HTTP bypass, stale policy, substituted digest, wrong scope, missing/invalid/expired/replayed evidence refuse. No local votes or risk-only waiting. |
| G3 | Real persistence and recovery (Logical information model–2.5) | PostgreSQL 18 selected-provider DB-01 demonstrates owner schema/credential isolation, scoped queries, atomic change/receipt/outbox, restart, concurrent update and rollback. Restore proves current revocation/erasure reconciliation and no regrant; meet recovery target or remain explicitly restricted. |
| G3 | Exchange, privacy and lifecycle (AUTHZ-12) | Versioned role export/import preview and atomic conflict refusal; repeated import no duplicate effects; subject and tenant export scoped; erasure/group/tenant disposal suppresses live authority, handles holds and residual retention, no other tenant disclosure; unknown hold blocks deletion; provider errors/uncertain commit safe. |
| G3 | Evidence and diagnostics (AUTHZ-08) | Committed changes and selected attempts yield required source events; duplicate/reordered transport and Audit uncertain receipt reconcile with same ID, receipt distinct from effect; unavailable evidence refuses critical effect, optional logging outage cannot grant authority; no recursive intake loop or secrets/PII in errors/logs. |
| G3 | Performance, limits and recovery (Capacity and reliability) | Measure stated workload, p95/p99 and deadlines with real local providers; bounds, rate limits, page/cursor isolation, competing bulk work, provider timeout and shutdown never produce unsafe permit or false completion. |
| G3 | Presentation, help and messages (Screens) | Selected native screens complete role/grant/change/review/self/installation/report journeys against real guarded operations; optional absence works; keyboard, screen reader, reflow, contrast, status/error feedback, en-GB and additional test locale, restricted help, navigation/sign-out and direct API denial demonstrated. |
| G4 | Integrated IAM and resource-owner operation | Current accepted Identity, Authentication, Clock and domain contract bindings establish source authority without reciprocal runtime dependency; representative protected domain create/read/share/revoke and accountless guest/public paths use pre-query scope and current source checks; no host-owned permission logic. |
| G4 | Installation lifecycle and cross-owner integration | Verify first-owner activation, invitation-only Domain 2 appointment, separate Domain 3 onboarding, scoped support, emergency restrictions and recovery; applicable Policy/Workflow, Audit, Message Queue, Scheduler, Reporting, Privacy and Help flows use their public contracts, including unavailable providers, replay and revocation. APP-02/03/04 and applicable trusted-time readiness evidence belong to designated owners. |

The access-decision and access-administration boundaries are established by the accepted architecture. No new general policy engine, external decision authority or architectural restructuring is required. Provider-owned contract publication and accepted operational bindings remain subsequent cross-owner implementation/acceptance deliverables. The receiving interfaces and failure semantics are fully specified for independent Authorisation implementation and substitutes; unavailable required evidence must refuse execution. That provider delivery is not evidence of a functioning integration and does not authorise an IAM workaround.


### Message Queue owner-qualified permission registry mapping (target v5)

The Message Queue design retains its dotted public permission vocabulary. Apply this exhaustive, one-to-one owner-declared mapping to the canonical resource:action registry, never generic separator rewriting.

| MQ permission | Authorisation registry name |
|---|---|
| message-queue.administration.read | message-queue.administration:read |
| message-queue.configuration.manage | message-queue.configuration:manage |
| message-queue.consume | message-queue:consume |
| message-queue.control.read | message-queue.control:read |
| message-queue.custody.read | message-queue.custody:read |
| message-queue.delivery.read | message-queue.delivery:read |
| message-queue.dispatch | message-queue:dispatch |
| message-queue.dispatch.manage | message-queue.dispatch:manage |
| message-queue.evidence.relay | message-queue.evidence:relay |
| message-queue.handoff | message-queue:handoff |
| message-queue.history.export | message-queue.history:export |
| message-queue.lifecycle.maintain | message-queue.lifecycle:maintain |
| message-queue.lifecycle.manage | message-queue.lifecycle:manage |
| message-queue.provider.manage | message-queue.provider:manage |
| message-queue.recovery.manage | message-queue.recovery:manage |
| message-queue.status.read | message-queue.status:read |
| message-queue.subscription.manage | message-queue.subscription:manage |
| message-queue.subscription.read | message-queue.subscription:read |

Owner message-queue; resource type exactly the portion before colon for each registered permission. MQ supplies a trusted descriptor of that canonical type bound to the actual target and scope; do not change the actual target or infer broad permission from descriptor type. Register only through existing source-owner catalogue port, no new Authorisation runtime operation or dependency.

Each registration has an owner-defined description and the classification below. All set publicEligible, guestEligible, delegable and ownerDelegable to false, and name only the scope kinds (tenant, installation) that apply.

| Registry names | Caller | Risk | Effect | Assurance |
|---|---|---|---|---|
| administration:read, control:read, custody:read, delivery:read, status:read, subscription:read (each under its message-queue resource) | Person or service | low; the owner may raise it, but a service caller is refused above medium | view | Default for the risk |
| message-queue.history:export | Person | high | change | AAL2, phishing resistant, at most 300 seconds |
| message-queue.configuration:manage, message-queue.dispatch:manage, message-queue.recovery:manage, message-queue.subscription:manage | Person | high | change | AAL2, phishing resistant, at most 300 seconds |
| message-queue.lifecycle:manage, message-queue.provider:manage | Person | critical | change | AAL2, phishing resistant, at most 300 seconds |
| message-queue:handoff, message-queue:dispatch, message-queue:consume, message-queue.evidence:relay, message-queue.lifecycle:maintain | Service only | medium | change | None: service proof has null human AAL |

Export needs its own permit in addition to the matching read. Controls also need any applicable policy and procedure.

The five service-only permissions are refused to person callers, are never assignable as browser privileges and are excluded from built-in role pattern expansion. They reach a named service identity only through an explicit scoped role or grant.

Context and decision rules never permit a high or critical permission to a service caller, and no registration here relaxes that: a service-only permission declared high or critical is refused. message-queue.lifecycle:maintain covers only routine disposition already due under Message Queue lifecycle policy; preservation, release and operator-requested disposal stay with message-queue.lifecycle:manage, which only people hold.

Policy and role grants match canonical names. Published MQ dotted names remain unchanged and cannot be accepted as alternate wildcard grants. An unregistered, ambiguous or conflicting entry denies. MQ enforces containment, target revision, approval, audit, lifecycle and current source and recipient decisions independently; a registry allowance is necessary, not sufficient.

### Temporal Gateway permission registration (TG-01–05)

The existing Gateway dotted command vocabulary remains stable. Authorisation registration uses the exact resource:action names below, owner `temporal-gateway`, active definition revision 1. No automatic conversion, wildcard registration or alias grants. The issuing owner declares no public, guest, delegated or owner-delegable eligibility; catalogue facts are empty unless subsequently versioned. Resource type is the full name before the colon; build a current trusted descriptor with actual scope and opaque resource/worker/binding ID, not a browser-provided claim. Tenant scope requires the source-verified owning group; absence refuses rather than inventing one. Installation uses Domain 2 and no tenant/group. The source owns eligibility, including exact run/attempt. All mappings require exact individually assigned rights; a source service has verified standing, credential audience, approved purpose and scoped mTLS/JWT, not human AAL.

| Gateway identifier | Authorisation name | Risk | Effect | Scope | Additional restriction |
|---|---|---|---|---|---|
| temporal-gateway.binding.manage | temporal-gateway.binding:manage | medium | change | installation | human-approved binding; scoped service may connect/drain/close only an already-approved immutable revision; no service setting change |
| temporal-gateway.worker.manage | temporal-gateway.worker:manage | medium | change | installation | service starts/drains/stops only registered deployment; human change requires separate current approval |
| temporal-gateway.status.read | temporal-gateway.status:read | low | view | both | exact deployment/status |
| temporal-gateway.inventory.read | temporal-gateway.inventory:read | medium | view | installation | installation Reader only; explicit grant |
| temporal-gateway.resource.read | temporal-gateway.resource:read | low | view | both | exact resource |
| temporal-gateway.execution.start | temporal-gateway.execution:start | medium | change | both | exact owner resource and source eligibility |
| temporal-gateway.execution.signal | temporal-gateway.execution:signal | medium | change | both | exact run and source eligibility |
| temporal-gateway.execution.cancel | temporal-gateway.execution:cancel | medium | change | both | exact run and source eligibility |
| temporal-gateway.schedule.create | temporal-gateway.schedule:create | medium | change | both | exact schedule |
| temporal-gateway.schedule.update | temporal-gateway.schedule:update | medium | change | both | exact schedule |
| temporal-gateway.schedule.control | temporal-gateway.schedule:control | medium | change | both | exact schedule |
| temporal-gateway.execution.reconcile | temporal-gateway.execution:reconcile | medium | view | both | exact operation, no change |
| temporal-gateway.execution.recover | temporal-gateway.execution:recover | critical | change | both | human only; AAL2 phishing resistant, max age 300 seconds, source procedure and evidence |
| temporal-gateway.worker.execute | temporal-gateway.worker:execute | medium | change | both | non-human only, exact registered handler/attempt |

“Both” means installation or actual tenant, not an inherited grant. Register the explicit service-eligible subset (all low/medium entries except human-only changes as restricted above); apply higher effective risk and assurance where applicable. Human sensitive binding/worker changes and recovery require phishing-resistant AAL2 within 300 seconds or stricter current policy, explicit human authority and required procedure/evidence; machine lifecycle cannot make or approve those changes. For medium-risk shared catalogue operations, Gateway/source must enforce this additional human branch before calling the provider; the Authorisation decision alone is insufficient. Domain 1 native Infrastructure administration remains outside application IAM and cannot imply Gateway rights. A deny, step-up, unavailable decision, missing descriptor/group or missing required procedure refuses; no provider access. Recheck on each stage and disclosure. Existing accepted unrelated registrations/roles are unchanged. New permissions must not appear through existing wildcard snapshots.

## UUID Generator dependency binding

Provider: `UUIDGenerator` contract version 1 (`1.0.0-target`), root package `@nuxt-layers/uuid-generator`; consult its root `CONTRACT.md`. This is a required dependency for owned record, event and command identifiers. The published target is sufficient for implementation and isolated contract substitutes, not proof of installed or operational compatibility.

Use the synchronous `generate-uuid` operation, `generateUuid(version)` with the owner's selected supported version (4 or 7); where no limiting version is specified, the provider default is 7. Accept only `result.ok === true` with the selected or default supported version, RFC variant 2, canonical lowercase `result.value.text` and matching 16-octet bytes; project the text to any existing owner-local ID-only binding. Do not change existing owner-local signatures or pass business context into the UUID library. No new host business service or provider API is implied.

Refuse the affected new allocation or admission using the owner's existing failure result; do not fabricate an identifier or silently fall back. Map `ok: false` or invalid provider output safely at the owner boundary without disclosing raw identifiers or provider exceptions. The record owner enforces scope and atomic uniqueness; retry a confirmed collision only within its bounded policy, never overwrite, and preserve an already allocated identifier on command replay or import. UUID validity does not grant access, prove existence, or establish trusted time. Test-only substitutes reproduce both successful and failed typed results; operational use requires independently accepted compatible revisions.


## Process source cooperation facet (target compatibility 1)

These are additive, server-only, compatibility-1 target projections of this owner's existing public service, not a replacement contract, new runtime dependency on Process, new HTTP route, new permission, alternative owner, or claim of implementation. The source's context and reference types are structural projections; a recipient validates them, does not trust request values or widen scope. The source event identifies the registered workload and current actor/authority independently; authenticate the invoking workload, re-establish current authority, deadline and purpose, validate the exact source, subject, scope, revision and allowed operation using owner-public bindings. Source Scope remains the actual source scope; provider-owned references use their actual context and a separately qualified association to the source; do not fabricate a tenant/group, elevate personal use to installation, or assume scope from identity, a UUID, role, membership or reference. Tenant-wide uses the exact independently verified tenant and authority anchor only; personal uses the permanent group and its actual tenant or null. An optional mode unsupported in the actual scope refuses; mandatory unavailable operations fail closed. Scope, revision, observedAt, validUntil and provenance on verified query results reflect independently qualified current facts; partial, stale, denied or unrepresentable facts do not become confirmed. Safe codes only; no sensitive data or protected existence in refusal. Command UUID is stable, exact input and source fingerprint; same identity and content reconciles original result, conflicting identity refuses, unknown is reconciled before any repeat. Provider implementation owns this projection and native mapping; host only supplies composed owner projection, never access, retry, data or business mappings.

The following projection is supplied by the owner through its composed service, retaining the native target's operations and behaviour.

```ts
export type ProcessSourceScope =
  | { installationId: string; kind: 'installation' }
  | { installationId: string; kind: 'tenant'; tenantId: string }
  | { installationId: string; kind: 'group'; tenantId: string; groupId: string }
  | { installationId: string; kind: 'personal'; tenantId: string | null; groupId: string }
export type ProcessSourceRef = { owner: string; type: string; id: string; scope: ProcessSourceScope; revision?: string }
export type ProcessBindingCall<E> = { event: E; scope: ProcessSourceScope; purpose: string; correlationId: string; deadline: string; signal?: AbortSignal }
export type ProcessQualification<T> =
  | { status: 'verified'; value: T; scope: ProcessSourceScope; source: ProcessSourceRef; revision: string; observedAt: string; validUntil: string }
  | { status: 'refused' | 'unavailable' | 'unknown'; code: string }
export type ProcessBindingCommand = { commandId: string; expectedRevision?: string; source: ProcessSourceRef }
export type ProcessBindingReceipt<T> =
  | { status: 'committed'; value: T; receipt: ProcessSourceRef; revision: string }
  | { status: 'pending' | 'unknown'; reconciliation: ProcessSourceRef; code: string }
  | { status: 'refused'; code: string }
export type ProcessAccessActor = { principal: ProcessSourceRef; kind: 'person' | 'service'; assurance: 'aal1' | 'aal2';
  phishingResistant: boolean; authenticatedAt: string; phishingResistantAt: string | null; session: string }
export type ProcessAccessDecision = { outcome: 'allow' | 'deny' | 'step-up' | 'unavailable'; allowed: boolean;
  obligations: readonly string[]; requiredAssurance?: { level: 'aal1' | 'aal2'; phishingResistant: boolean; maxAgeSeconds?: number } }
export type ProcessPermissionRegistration = { name: string; description: string; risk: 'low' | 'medium' | 'high' | 'critical'; effect: 'view' | 'change';
  scopes: readonly ProcessSourceScope['kind'][]; publicEligible: false; guestEligible: false }
export interface ProcessAuthorisationFacet<E> {
  decideProcess(c: ProcessBindingCall<E>, input: { actor: ProcessAccessActor; permission: string; resource: ProcessSourceRef; facts: Readonly<Record<string,string|number|boolean|null>> }): Promise<ProcessQualification<ProcessAccessDecision>>
  listProcessScopes(c: ProcessBindingCall<E>, input: { permission: string; cursor?: string; limit: number }): Promise<ProcessQualification<{ scopes: readonly ProcessSourceScope[]; resources: readonly ProcessSourceRef[]; nextCursor: string | null }>>
  registerProcessPermissions(c: ProcessBindingCall<E>, definitions: readonly ProcessPermissionRegistration[]): Promise<ProcessQualification<{ registered: true }>>
}
```

The additive projected source decision uses the existing access evaluator, permission registration and visible-group/grant queries, preserving native step-up and obligations. For tenant scope the actual tenant-qualified root/founding anchor is checked, and permission must expressly cover the source's tenant-wide resource; no inherited access. For installation-personal use Domain 3 owner personal-group route and current standing, never Domain 2. For tenant personal scope check sole permanent member, no delegation. For installation scope use real Domain 2 authority. For explicit authorised cross-tenant participation preserve actual target scope and verified grant. Actor in input is independently authenticated; a service can only perform registered workload operations, not human decisions. Candidate scopes/refs are necessary not sufficient; item permission and source role/participation evaluated by owner on each use. Cursor bound to caller/scope/permission and coverage; refuse partial if complete list unavailable. Register only the declared Process permission catalogue; no wildcards, default role or implicit grant. Native Scope and decide signatures unchanged.
