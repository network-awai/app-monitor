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

export const objProcessEntry = defineObject({
  apiName: "ProcessEntry",
  displayName: "Process Entry",
  pluralDisplayName: "Process Entrys",
  description: "A running process identified by its PID and start time, representing personal data that reveals which applications are active.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    pid: int(),
    startedAt: ts(),
    processName: str(),
    cpuUsage: dbl(),
    memoryUsage: int(),
    isPersonalData: bool(),
    snapshotId: str(),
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

export const objSystemMetricsSnapshot = defineObject({
  apiName: "SystemMetricsSnapshot",
  displayName: "System Metrics Snapshot",
  pluralDisplayName: "System Metrics Snapshots",
  description: "An aggregate system-level metrics reading capturing CPU, memory, and load averages without exposing per-process personal data.",
  primaryKeyPropertyApiName: "snapshotId",
  titlePropertyApiName: "snapshotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    snapshotId: str(),
    capturedAt: ts(),
    cpuLoadAverage: dbl(),
    totalMemoryUsed: int(),
    totalMemoryFree: int(),
    swapUsed: int(),
    entryId: str(),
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

export const objAiueosCapability = defineObject({
  apiName: "AiueosCapability",
  displayName: "AIUEOS Capability",
  pluralDisplayName: "AIUEOS Capabilitys",
  description: "A registered capability within the AIUEOS catalog that can be granted to consumers, with execution mode and egress posture controls.",
  primaryKeyPropertyApiName: "capabilityId",
  titlePropertyApiName: "capabilityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    capabilityId: str(),
    capabilityName: str(),
    isPublished: bool(),
    statusLabel: str(),
    grantId: str(),
    registryEntryId: str(),
    suiteId: str(),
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

export const objCapabilityGrant = defineObject({
  apiName: "CapabilityGrant",
  displayName: "Capability Grant",
  pluralDisplayName: "Capability Grants",
  description: "An authorization record granting a specific capability to a consumer, with revocation tracking.",
  primaryKeyPropertyApiName: "grantId",
  titlePropertyApiName: "grantId",
  implementsInterfaces: interfaceMapping,
  properties: {
    grantId: str(),
    grantedAt: ts(),
    revokedAt: ts(),
    isRevoked: bool(),
    grantScope: str(),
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

export const objBlueprintRegistryEntry = defineObject({
  apiName: "BlueprintRegistryEntry",
  displayName: "Blueprint Registry Entry",
  pluralDisplayName: "Blueprint Registry Entrys",
  description: "A catalog entry in the itonami blueprint registry linking a capability to its ISIC classification and domain.",
  primaryKeyPropertyApiName: "registryEntryId",
  titlePropertyApiName: "registryEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registryEntryId: str(),
    blueprintId: str(),
    blueprintName: str(),
    isicRev5Code: str(),
    domainSlug: str(),
    registeredAt: ts(),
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

export const objMonitorTestSuite = defineObject({
  apiName: "MonitorTestSuite",
  displayName: "Monitor Test Suite",
  pluralDisplayName: "Monitor Test Suites",
  description: "A test suite record for validating capability parity, model correctness, and process entry identity semantics.",
  primaryKeyPropertyApiName: "suiteId",
  titlePropertyApiName: "suiteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    suiteId: str(),
    suiteName: str(),
    lastRunAt: ts(),
    passCount: int(),
    failCount: int(),
    allPassed: bool(),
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

export const linkProcessEntryBelongsToSnapshot = defineLink({
  apiName: "processEntryBelongsToSnapshot",
  one: {
    object: objProcessEntry,
    metadata: {
      apiName: "processEntries",
      displayName: "processEntries",
      pluralDisplayName: "processEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSystemMetricsSnapshot,
    metadata: {
      apiName: "snapshot",
      displayName: "snapshot",
      pluralDisplayName: "snapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const linkCapabilityGrantAuthorizesCapability = defineLink({
  apiName: "capabilityGrantAuthorizesCapability",
  one: {
    object: objCapabilityGrant,
    metadata: {
      apiName: "grants",
      displayName: "grants",
      pluralDisplayName: "grants",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAiueosCapability,
    metadata: {
      apiName: "capability",
      displayName: "capability",
      pluralDisplayName: "capability",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "grantId",
});

export const linkBlueprintEntryRegistersCapability = defineLink({
  apiName: "blueprintEntryRegistersCapability",
  one: {
    object: objBlueprintRegistryEntry,
    metadata: {
      apiName: "registeredCapabilities",
      displayName: "registeredCapabilities",
      pluralDisplayName: "registeredCapabilities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAiueosCapability,
    metadata: {
      apiName: "registryEntry",
      displayName: "registryEntry",
      pluralDisplayName: "registryEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registryEntryId",
});

export const linkTestSuiteValidatesCapability = defineLink({
  apiName: "testSuiteValidatesCapability",
  one: {
    object: objMonitorTestSuite,
    metadata: {
      apiName: "validatedCapabilities",
      displayName: "validatedCapabilities",
      pluralDisplayName: "validatedCapabilities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAiueosCapability,
    metadata: {
      apiName: "testSuite",
      displayName: "testSuite",
      pluralDisplayName: "testSuite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "suiteId",
});

export const linkSnapshotCoversProcessEntries = defineLink({
  apiName: "snapshotCoversProcessEntries",
  one: {
    object: objSystemMetricsSnapshot,
    metadata: {
      apiName: "coveredProcessEntries",
      displayName: "coveredProcessEntries",
      pluralDisplayName: "coveredProcessEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessEntry,
    metadata: {
      apiName: "snapshot",
      displayName: "snapshot",
      pluralDisplayName: "snapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "snapshotId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "appMonitorActivityOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "appMonitorActivityOntologyGovernedRecords",
      displayName: "appMonitorActivityOntologyGovernedRecords",
      pluralDisplayName: "appMonitorActivityOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessEntry,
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
  apiName: "appMonitorActivityOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "appMonitorActivityOntologyDomainItems",
      displayName: "appMonitorActivityOntologyDomainItems",
      pluralDisplayName: "appMonitorActivityOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessEntry,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCaptureMetricsSnapshot = defineCreateObjectAction({
  objectType: objSystemMetricsSnapshot,
  apiName: "capture-metrics-snapshot",
  displayName: "Capture Metrics Snapshot",
  description: "Records a new aggregate system metrics snapshot capturing CPU, memory, and load averages.",
  status: "active",
  parameterConfiguration: {
    snapshotId: reqStr(),
    capturedAt: reqTs(),
    cpuLoadAverage: reqDbl(),
    totalMemoryUsed: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishAiueosCapability = defineCreateObjectAction({
  objectType: objAiueosCapability,
  apiName: "publish-aiueos-capability",
  displayName: "Publish AIUEOS Capability",
  description: "Marks a capability as published to the catalog, making it available for grants.",
  status: "active",
  parameterConfiguration: {
    capabilityId: reqStr(),
    capabilityName: reqStr(),
    isPublished: reqBool(),
    statusLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeCapabilityGrant = defineCreateObjectAction({
  objectType: objCapabilityGrant,
  apiName: "revoke-capability-grant",
  displayName: "Revoke Capability Grant",
  description: "Revokes an active capability grant, setting the revokedAt timestamp and isRevoked flag.",
  status: "active",
  parameterConfiguration: {
    grantId: reqStr(),
    grantedAt: reqTs(),
    revokedAt: reqTs(),
    isRevoked: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterBlueprintEntry = defineCreateObjectAction({
  objectType: objBlueprintRegistryEntry,
  apiName: "register-blueprint-entry",
  displayName: "Register Blueprint Entry",
  description: "Registers a new blueprint entry in the itonami catalog with ISIC classification.",
  status: "active",
  parameterConfiguration: {
    registryEntryId: reqStr(),
    blueprintId: reqStr(),
    blueprintName: reqStr(),
    isicRev5Code: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunTestSuite = defineCreateObjectAction({
  objectType: objMonitorTestSuite,
  apiName: "run-test-suite",
  displayName: "Run Test Suite",
  description: "Executes the test suite and updates pass/fail counts and lastRunAt timestamp.",
  status: "active",
  parameterConfiguration: {
    suiteId: reqStr(),
    suiteName: reqStr(),
    lastRunAt: reqTs(),
    passCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshProcessList = defineCreateObjectAction({
  objectType: objProcessEntry,
  apiName: "refresh-process-list",
  displayName: "Refresh Process List",
  description: "Enumerates current processes and updates or creates ProcessEntry records keyed by PID and start time.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    pid: reqInt(),
    startedAt: reqTs(),
    processName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
