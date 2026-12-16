<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-jp-ashiba-actor — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-jp-ashiba-actor-v1`
- **Display Name**: Ashiba Actor Identity Governance
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `ashibaActorIdentityGovernanceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `ashibaActorIdentityGovernanceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ActorIdentity` (PK: `entityId`) — A registered actor identity record that binds a DID to a governance role within the Ashiba actor runtime.
- `DidWebDocument` (PK: `entityId`) — A DID Web Document containing verification material and service endpoints for actor identity resolution.
- `IdentityClaim` (PK: `entityId`) — An identity claim record asserting a specific credential or attribute about an actor, governed by CLJK-origin policy.
- `CljkOrigin` (PK: `entityId`) — A Clojure CLI build provenance record tracking the origin and integrity of CLJK artifacts used in the Ashiba actor runtime.
- `MurakumoGate` (PK: `entityId`) — A Murakumo gate control record governing egress and execution permissions for actor operations under ADR-2608130100.
- `StorageProfile` (PK: `entityId`) — A storage profile record defining persistence and retention policies for actor-related data within the Ashiba runtime.
