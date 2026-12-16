import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objActorIdentity = defineObject({
  apiName: "ActorIdentity",
  displayName: "Actor Identity",
  pluralDisplayName: "Actor Identitys",
  description: "A registered actor identity record that binds a DID to a governance role within the Ashiba actor runtime.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didValue: str(),
    governanceRole: str(),
    registrationTimestamp: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDidWebDocument = defineObject({
  apiName: "DidWebDocument",
  displayName: "DID Web Document",
  pluralDisplayName: "DID Web Documents",
  description: "A DID Web Document containing verification material and service endpoints for actor identity resolution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didSubject: str(),
    verificationMethodCount: int(),
    serviceEndpointCount: int(),
    lastResolvedTimestamp: ts(),
    isRevoked: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentityClaim = defineObject({
  apiName: "IdentityClaim",
  displayName: "Identity Claim",
  pluralDisplayName: "Identity Claims",
  description: "An identity claim record asserting a specific credential or attribute about an actor, governed by CLJK-origin policy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimIssuerDid: str(),
    claimSubjectDid: str(),
    claimType: str(),
    issuedTimestamp: ts(),
    expiryTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCljkOrigin = defineObject({
  apiName: "CljkOrigin",
  displayName: "CLJK Origin",
  pluralDisplayName: "CLJK Origins",
  description: "A Clojure CLI build provenance record tracking the origin and integrity of CLJK artifacts used in the Ashiba actor runtime.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    buildHash: str(),
    sourceRepository: str(),
    buildTimestamp: ts(),
    isVerified: bool(),
    artifactSizeBytes: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoGate = defineObject({
  apiName: "MurakumoGate",
  displayName: "Murakumo Gate",
  pluralDisplayName: "Murakumo Gates",
  description: "A Murakumo gate control record governing egress and execution permissions for actor operations under ADR-2608130100.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateName: str(),
    lastToggledTimestamp: ts(),
    toggledByEntityId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStorageProfile = defineObject({
  apiName: "StorageProfile",
  displayName: "Storage Profile",
  pluralDisplayName: "Storage Profiles",
  description: "A storage profile record defining persistence and retention policies for actor-related data within the Ashiba runtime.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileName: str(),
    retentionDays: int(),
    encryptionEnabled: bool(),
    maxStorageBytes: int(),
    lastModifiedTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkActorIdentityHasDidDocument = defineLink({
  apiName: "actorIdentityHasDidDocument",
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

export const linkIdentityClaimIssuedByActor = defineLink({
  apiName: "identityClaimIssuedByActor",
  one: {
    object: objActorIdentity,
    metadata: {
      apiName: "issuedClaims",
      displayName: "issuedClaims",
      pluralDisplayName: "issuedClaims",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentityClaim,
    metadata: {
      apiName: "issuingActor",
      displayName: "issuingActor",
      pluralDisplayName: "issuingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIdentityClaimVerifiedByCljkOrigin = defineLink({
  apiName: "identityClaimVerifiedByCljkOrigin",
  one: {
    object: objIdentityClaim,
    metadata: {
      apiName: "verifiedByOrigins",
      displayName: "verifiedByOrigins",
      pluralDisplayName: "verifiedByOrigins",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCljkOrigin,
    metadata: {
      apiName: "claim",
      displayName: "claim",
      pluralDisplayName: "claim",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMurakumoGateGovernsActor = defineLink({
  apiName: "murakumoGateGovernsActor",
  one: {
    object: objMurakumoGate,
    metadata: {
      apiName: "governedActors",
      displayName: "governedActors",
      pluralDisplayName: "governedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorIdentity,
    metadata: {
      apiName: "governingGate",
      displayName: "governingGate",
      pluralDisplayName: "governingGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStorageProfileAppliesToActor = defineLink({
  apiName: "storageProfileAppliesToActor",
  one: {
    object: objStorageProfile,
    metadata: {
      apiName: "applicableActors",
      displayName: "applicableActors",
      pluralDisplayName: "applicableActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorIdentity,
    metadata: {
      apiName: "storageProfile",
      displayName: "storageProfile",
      pluralDisplayName: "storageProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "ashibaActorIdentityGovernanceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "ashibaActorIdentityGovernanceGovernedRecords",
      displayName: "ashibaActorIdentityGovernanceGovernedRecords",
      pluralDisplayName: "ashibaActorIdentityGovernanceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorIdentity,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "ashibaActorIdentityGovernanceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "ashibaActorIdentityGovernanceDomainItems",
      displayName: "ashibaActorIdentityGovernanceDomainItems",
      pluralDisplayName: "ashibaActorIdentityGovernanceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorIdentity,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterActorIdentity = defineCreateObjectAction({
  objectType: objActorIdentity,
  apiName: "register-actor-identity",
  displayName: "Register Actor Identity",
  description: "Registers a new actor identity with a DID value and governance role, creating the initial identity record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didValue: reqStr(),
    governanceRole: reqStr(),
    registrationTimestamp: reqTs(),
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
  description: "Triggers resolution of a DID Web Document, updating the lastResolvedTimestamp and verifying document integrity.",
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

export const actionRevokeIdentityClaim = defineCreateObjectAction({
  objectType: objIdentityClaim,
  apiName: "revoke-identity-claim",
  displayName: "Revoke Identity Claim",
  description: "Revokes an active identity claim by setting its expiry to the current timestamp, preventing further use.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimIssuerDid: reqStr(),
    claimSubjectDid: reqStr(),
    claimType: reqStr(),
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
  description: "Toggles the egress posture and execution mode of a Murakumo gate control, recording the toggling actor and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateName: reqStr(),
    lastToggledTimestamp: reqTs(),
    toggledByEntityId: reqStr(),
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
  description: "Cryptographically verifies the build hash of a CLJK origin record against the source repository artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    buildHash: reqStr(),
    sourceRepository: reqStr(),
    buildTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateStorageProfile = defineCreateObjectAction({
  objectType: objStorageProfile,
  apiName: "update-storage-profile",
  displayName: "Update Storage Profile",
  description: "Updates retention, encryption, or capacity settings on a storage profile record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    profileName: reqStr(),
    retentionDays: reqInt(),
    encryptionEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
