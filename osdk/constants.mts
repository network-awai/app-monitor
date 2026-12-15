export const REPO_FULL_NAME = "network-awai/app-monitor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-monitor-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.appmonitoractivity" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppMonitor" as const;
export const ONTOLOGY_DISPLAY_NAME = "Activity Monitor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the mokuroku-based Activity Monitor, modeling process identity, system metrics, capability grants, and the AIUEOS WASM publication pipeline." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/app-monitor-activity-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcessEntry": "entityId",
  "SystemMetricsSnapshot": "entityId",
  "CapabilityGrant": "entityId",
  "AiueosCapability": "entityId",
  "MonitorTestSuite": "entityId",
  "BlueprintRegistryEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "refresh-process-list": {
    "objectType": "ProcessEntry",
    "primaryKey": "entityId"
  },
  "capture-metrics-snapshot": {
    "objectType": "SystemMetricsSnapshot",
    "primaryKey": "entityId"
  },
  "revoke-capability-grant": {
    "objectType": "CapabilityGrant",
    "primaryKey": "entityId"
  },
  "publish-aiueos-capability": {
    "objectType": "AiueosCapability",
    "primaryKey": "entityId"
  },
  "run-test-suite": {
    "objectType": "MonitorTestSuite",
    "primaryKey": "entityId"
  },
  "register-blueprint-entry": {
    "objectType": "BlueprintRegistryEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
