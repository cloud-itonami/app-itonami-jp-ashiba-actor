import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-jp-ashiba-actor under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objActorIdentity = defineObject({
  apiName: "ActorIdentity",
  displayName: "Actor Identity",
  pluralDisplayName: "Actor Identitys",
  description: "Represents a registered actor within the Ashiba network with a Decentralized Identifier (DID) and associated identity claims.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didValue: str(),
    actorLabel: str(),
    registrationTimestamp: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentityClaim = defineObject({
  apiName: "IdentityClaim",
  displayName: "Identity Claim",
  pluralDisplayName: "Identity Claims",
  description: "A verifiable credential or claim attached to an actor identity, sourced from identity-claims.edn.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimType: str(),
    claimPayload: str(),
    issuerDid: str(),
    issuedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoGate = defineObject({
  apiName: "MurakumoGate",
  displayName: "Murakumo Gate",
  pluralDisplayName: "Murakumo Gates",
  description: "A gate or access-control point managed by the Murakumo module, controlling actor passage through the network.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateName: str(),
    accessPolicy: str(),
    isOpen: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDidWebDocument = defineObject({
  apiName: "DidWebDocument",
  displayName: "DID Web Document",
  pluralDisplayName: "DID Web Documents",
  description: "A DID Web document containing verification methods and service endpoints, as resolved from .well-known/did.json.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didSubject: str(),
    verificationMethodCount: int(),
    serviceEndpointCount: int(),
    resolvedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStorageProfile = defineObject({
  apiName: "StorageProfile",
  displayName: "Storage Profile",
  pluralDisplayName: "Storage Profiles",
  description: "A storage configuration profile defining how actor artifacts and claims are persisted, sourced from storage-profile.edn.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileName: str(),
    backendType: str(),
    retentionDays: int(),
    isDefault: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCljkOrigin = defineObject({
  apiName: "CljkOrigin",
  displayName: "CLJK Origin",
  pluralDisplayName: "CLJK Origins",
  description: "Provenance record for ClojureScript (CLJK) source artifacts, tracking origin and build metadata from cljk-origin.edn.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourcePath: str(),
    buildHash: str(),
    compiledAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkActorHasIdentityClaim = defineLink({
  apiName: "actorHasIdentityClaim",
  one: {
    object: objActorIdentity,
    metadata: {
      apiName: "identityClaims",
      displayName: "identityClaims",
      pluralDisplayName: "identityClaims",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentityClaim,
    metadata: {
      apiName: "actorIdentity",
      displayName: "actorIdentity",
      pluralDisplayName: "actorIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorResolvesDidDocument = defineLink({
  apiName: "actorResolvesDidDocument",
  one: {
    object: objActorIdentity,
    metadata: {
      apiName: "didDocuments",
      displayName: "didDocuments",
      pluralDisplayName: "didDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDidWebDocument,
    metadata: {
      apiName: "actorIdentity",
      displayName: "actorIdentity",
      pluralDisplayName: "actorIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMurakumoGateGuardsActor = defineLink({
  apiName: "murakumoGateGuardsActor",
  one: {
    object: objMurakumoGate,
    metadata: {
      apiName: "guardedActors",
      displayName: "guardedActors",
      pluralDisplayName: "guardedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorIdentity,
    metadata: {
      apiName: "guardingGate",
      displayName: "guardingGate",
      pluralDisplayName: "guardingGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorUsesStorageProfile = defineLink({
  apiName: "actorUsesStorageProfile",
  one: {
    object: objActorIdentity,
    metadata: {
      apiName: "storageProfiles",
      displayName: "storageProfiles",
      pluralDisplayName: "storageProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStorageProfile,
    metadata: {
      apiName: "actorIdentity",
      displayName: "actorIdentity",
      pluralDisplayName: "actorIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCljkOriginProducesArtifact = defineLink({
  apiName: "cljkOriginProducesArtifact",
  one: {
    object: objCljkOrigin,
    metadata: {
      apiName: "producedDocuments",
      displayName: "producedDocuments",
      pluralDisplayName: "producedDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDidWebDocument,
    metadata: {
      apiName: "originRecord",
      displayName: "originRecord",
      pluralDisplayName: "originRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterActorIdentity = defineCreateObjectAction({
  objectType: objActorIdentity,
  apiName: "register-actor-identity",
  displayName: "Register Actor Identity",
  description: "Registers a new actor in the Ashiba network, assigning a DID and activating the identity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didValue: reqStr(),
    actorLabel: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeIdentityClaim = defineCreateObjectAction({
  objectType: objIdentityClaim,
  apiName: "revoke-identity-claim",
  displayName: "Revoke Identity Claim",
  description: "Revokes an active identity claim, marking it as no longer valid for verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimType: reqStr(),
    claimPayload: reqStr(),
    issuerDid: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionToggleMurakumoGate = defineCreateObjectAction({
  objectType: objMurakumoGate,
  apiName: "toggle-murakumo-gate",
  displayName: "Toggle Murakumo Gate",
  description: "Opens or closes a Murakumo gate to control actor passage through the network.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateName: reqStr(),
    accessPolicy: reqStr(),
    isOpen: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveDidDocument = defineCreateObjectAction({
  objectType: objDidWebDocument,
  apiName: "resolve-did-document",
  displayName: "Resolve DID Document",
  description: "Triggers resolution of a DID Web document from its well-known endpoint and updates the resolvedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didSubject: reqStr(),
    verificationMethodCount: reqInt(),
    serviceEndpointCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCljkBuildHash = defineCreateObjectAction({
  objectType: objCljkOrigin,
  apiName: "verify-cljk-build-hash",
  displayName: "Verify CLJK Build Hash",
  description: "Verifies the integrity of a CLJK build artifact by recomputing and comparing the build hash.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourcePath: reqStr(),
    buildHash: reqStr(),
    compiledAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
