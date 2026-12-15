import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace captureMetricsSnapshot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capturedAt: {
      displayName: 'CapturedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cpuLoadAverage: {
      displayName: 'CpuLoadAverage';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    freeMemoryBytes: {
      displayName: 'FreeMemoryBytes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    swapUsedBytes: {
      displayName: 'SwapUsedBytes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    totalMemoryBytes: {
      displayName: 'TotalMemoryBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record a new aggregate system metrics snapshot (CPU load, memory, swap) without personal data.
   */
  export interface Params {
    readonly capturedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cpuLoadAverage: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly freeMemoryBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly swapUsedBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly totalMemoryBytes: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new aggregate system metrics snapshot (CPU load, memory, swap) without personal data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: captureMetricsSnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<captureMetricsSnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new aggregate system metrics snapshot (CPU load, memory, swap) without personal data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} capturedAt
 * @param {ActionParam.PrimitiveType<"double">} cpuLoadAverage
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [freeMemoryBytes]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [swapUsedBytes]
 * @param {ActionParam.PrimitiveType<"integer">} totalMemoryBytes
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface captureMetricsSnapshot extends ActionDefinition<captureMetricsSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureMetricsSnapshot';
    description: 'Record a new aggregate system metrics snapshot (CPU load, memory, swap) without personal data.';
    displayName: 'Capture Metrics Snapshot';
    modifiedEntities: {
      SystemMetricsSnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: captureMetricsSnapshot.ParamsDefinition;
    rid: 'ri.action.capture-metrics-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'capture-metrics-snapshot';

    signatures: captureMetricsSnapshot.Signatures;
  };
  apiName: 'captureMetricsSnapshot';
  type: 'action';
  unsanitizedApiName: 'capture-metrics-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const captureMetricsSnapshot: captureMetricsSnapshot = {
  apiName: 'captureMetricsSnapshot',
  type: 'action',
  unsanitizedApiName: 'capture-metrics-snapshot',
  osdkMetadata: $osdkMetadata,
};
