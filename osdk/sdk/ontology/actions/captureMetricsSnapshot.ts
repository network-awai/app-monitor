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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    snapshotId: {
      displayName: 'SnapshotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    swapUsed: {
      displayName: 'SwapUsed';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    totalMemoryFree: {
      displayName: 'TotalMemoryFree';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    totalMemoryUsed: {
      displayName: 'TotalMemoryUsed';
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
   * Records a new aggregate system metrics snapshot capturing CPU, memory, and load averages.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly capturedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cpuLoadAverage: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly snapshotId: ActionParam.PrimitiveType<'string'>;

    readonly swapUsed?: ActionParam.PrimitiveType<'integer'> | null;

    readonly totalMemoryFree?: ActionParam.PrimitiveType<'integer'> | null;

    readonly totalMemoryUsed: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new aggregate system metrics snapshot capturing CPU, memory, and load averages.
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
 * Records a new aggregate system metrics snapshot capturing CPU, memory, and load averages.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} capturedAt
 * @param {ActionParam.PrimitiveType<"double">} cpuLoadAverage
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} snapshotId
 * @param {ActionParam.PrimitiveType<"integer">} [swapUsed]
 * @param {ActionParam.PrimitiveType<"integer">} [totalMemoryFree]
 * @param {ActionParam.PrimitiveType<"integer">} totalMemoryUsed
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface captureMetricsSnapshot extends ActionDefinition<captureMetricsSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureMetricsSnapshot';
    description: 'Records a new aggregate system metrics snapshot capturing CPU, memory, and load averages.';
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
