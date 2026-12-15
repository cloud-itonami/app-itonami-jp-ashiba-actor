export const REPO_FULL_NAME = "cloud-itonami/app-itonami-jp-ashiba-actor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-jp-ashiba-actor-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ashibaactoridentity" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiJpAshibaActor" as const;
export const ONTOLOGY_DISPLAY_NAME = "Ashiba Actor Identity Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for decentralized actor identity, DID resolution, and Murakumo gate governance within the Ashiba actor network." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ashiba-actor-identity-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ActorIdentity": "entityId",
  "IdentityClaim": "entityId",
  "MurakumoGate": "entityId",
  "DidWebDocument": "entityId",
  "StorageProfile": "entityId",
  "CljkOrigin": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-actor-identity": {
    "objectType": "ActorIdentity",
    "primaryKey": "entityId"
  },
  "revoke-identity-claim": {
    "objectType": "IdentityClaim",
    "primaryKey": "entityId"
  },
  "toggle-murakumo-gate": {
    "objectType": "MurakumoGate",
    "primaryKey": "entityId"
  },
  "resolve-did-document": {
    "objectType": "DidWebDocument",
    "primaryKey": "entityId"
  },
  "verify-cljk-build-hash": {
    "objectType": "CljkOrigin",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
