<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-monitor — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-monitor-v1`
- **Display Name**: Activity Monitor Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `appMonitorActivityOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `appMonitorActivityOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ProcessEntry` (PK: `entryId`) — A running process identified by its PID and start time, representing personal data that reveals which applications are active.
- `SystemMetricsSnapshot` (PK: `snapshotId`) — An aggregate system-level metrics reading capturing CPU, memory, and load averages without exposing per-process personal data.
- `AiueosCapability` (PK: `capabilityId`) — A registered capability within the AIUEOS catalog that can be granted to consumers, with execution mode and egress posture controls.
- `CapabilityGrant` (PK: `grantId`) — An authorization record granting a specific capability to a consumer, with revocation tracking.
- `BlueprintRegistryEntry` (PK: `registryEntryId`) — A catalog entry in the itonami blueprint registry linking a capability to its ISIC classification and domain.
- `MonitorTestSuite` (PK: `suiteId`) — A test suite record for validating capability parity, model correctness, and process entry identity semantics.
