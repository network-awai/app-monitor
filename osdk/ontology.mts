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
  description: "Common governed interface for network-awai/app-monitor under ADR-2608130100 and ADR-0093.",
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

export const objProcessEntry = defineObject({
  apiName: "ProcessEntry",
  displayName: "Process Entry",
  pluralDisplayName: "Process Entrys",
  description: "A running process identified by its PID and start time, preventing stale selection after PID reuse.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pid: int(),
    startedAt: ts(),
    processName: str(),
    cpuUsage: dbl(),
    memoryBytes: int(),
    isRunning: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSystemMetricsSnapshot = defineObject({
  apiName: "SystemMetricsSnapshot",
  displayName: "System Metrics Snapshot",
  pluralDisplayName: "System Metrics Snapshots",
  description: "Aggregate system-level metrics (CPU load, memory pressure) that contain no personal data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    capturedAt: ts(),
    cpuLoadAverage: dbl(),
    totalMemoryBytes: int(),
    freeMemoryBytes: int(),
    swapUsedBytes: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCapabilityGrant = defineObject({
  apiName: "CapabilityGrant",
  displayName: "Capability Grant",
  pluralDisplayName: "Capability Grants",
  description: "A scoped permission grant separating process/list (personal) from system/metrics (aggregate).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    grantScope: str(),
    grantedTo: str(),
    isActive: bool(),
    issuedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAiueosCapability = defineObject({
  apiName: "AiueosCapability",
  displayName: "AIUEOS Capability",
  pluralDisplayName: "AIUEOS Capabilitys",
  description: "A WASM-compiled capability module published through the AIUEOS pipeline with provenance tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    capabilityName: str(),
    wasmArtifactPath: str(),
    sourceEdnPath: str(),
    publicationStatus: str(),
    publishedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMonitorTestSuite = defineObject({
  apiName: "MonitorTestSuite",
  displayName: "Monitor Test Suite",
  pluralDisplayName: "Monitor Test Suites",
  description: "A kotoba.test suite validating capability parity and model correctness for the monitor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    suiteName: str(),
    testFilePath: str(),
    lastRunAt: ts(),
    allPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBlueprintRegistryEntry = defineObject({
  apiName: "BlueprintRegistryEntry",
  displayName: "Blueprint Registry Entry",
  pluralDisplayName: "Blueprint Registry Entrys",
  description: "A catalog entry in the itonami blueprint registry, classified by ISIC Rev.5 code.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintId: str(),
    isicRev5Code: str(),
    domainSlug: str(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProcessHasMetrics = defineLink({
  apiName: "processHasMetrics",
  one: {
    object: objProcessEntry,
    metadata: {
      apiName: "metricsSnapshots",
      displayName: "metricsSnapshots",
      pluralDisplayName: "metricsSnapshots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSystemMetricsSnapshot,
    metadata: {
      apiName: "processes",
      displayName: "processes",
      pluralDisplayName: "processes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCapabilityHasTestSuite = defineLink({
  apiName: "capabilityHasTestSuite",
  one: {
    object: objAiueosCapability,
    metadata: {
      apiName: "testSuites",
      displayName: "testSuites",
      pluralDisplayName: "testSuites",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMonitorTestSuite,
    metadata: {
      apiName: "capability",
      displayName: "capability",
      pluralDisplayName: "capability",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGrantAuthorizesCapability = defineLink({
  apiName: "grantAuthorizesCapability",
  one: {
    object: objCapabilityGrant,
    metadata: {
      apiName: "authorizedCapabilities",
      displayName: "authorizedCapabilities",
      pluralDisplayName: "authorizedCapabilities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAiueosCapability,
    metadata: {
      apiName: "grant",
      displayName: "grant",
      pluralDisplayName: "grant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBlueprintContainsCapability = defineLink({
  apiName: "blueprintContainsCapability",
  one: {
    object: objBlueprintRegistryEntry,
    metadata: {
      apiName: "capabilities",
      displayName: "capabilities",
      pluralDisplayName: "capabilities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAiueosCapability,
    metadata: {
      apiName: "blueprint",
      displayName: "blueprint",
      pluralDisplayName: "blueprint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcessBelongsToGrant = defineLink({
  apiName: "processBelongsToGrant",
  one: {
    object: objProcessEntry,
    metadata: {
      apiName: "processes",
      displayName: "processes",
      pluralDisplayName: "processes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCapabilityGrant,
    metadata: {
      apiName: "grant",
      displayName: "grant",
      pluralDisplayName: "grant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRefreshProcessList = defineCreateObjectAction({
  objectType: objProcessEntry,
  apiName: "refresh-process-list",
  displayName: "Refresh Process List",
  description: "Re-enumerate running processes, updating CPU, memory, and liveness for all ProcessEntry records.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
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

export const actionCaptureMetricsSnapshot = defineCreateObjectAction({
  objectType: objSystemMetricsSnapshot,
  apiName: "capture-metrics-snapshot",
  displayName: "Capture Metrics Snapshot",
  description: "Record a new aggregate system metrics snapshot (CPU load, memory, swap) without personal data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    capturedAt: reqTs(),
    cpuLoadAverage: reqDbl(),
    totalMemoryBytes: reqInt(),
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
  description: "Deactivate a capability grant, preventing further data access through that scope.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    grantScope: reqStr(),
    grantedTo: reqStr(),
    isActive: reqBool(),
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
  description: "Mark a WASM capability artifact as published, recording the publication timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    capabilityName: reqStr(),
    wasmArtifactPath: reqStr(),
    sourceEdnPath: reqStr(),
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
  description: "Execute the kotoba.test suite and update lastRunAt and allPassed status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    suiteName: reqStr(),
    testFilePath: reqStr(),
    lastRunAt: reqTs(),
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
  description: "Add or update a blueprint entry in the itonami registry with ISIC Rev.5 classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blueprintId: reqStr(),
    isicRev5Code: reqStr(),
    domainSlug: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
