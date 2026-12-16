import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace refreshProcessList {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    cpuUsage: {
      displayName: 'CpuUsage';
      multiplicity: false;
      nullable: true;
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
      nullable: false;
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
    isPersonalData: {
      displayName: 'IsPersonalData';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    memoryUsage: {
      displayName: 'MemoryUsage';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pid: {
      displayName: 'Pid';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    processName: {
      displayName: 'ProcessName';
      multiplicity: false;
      nullable: false;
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
      nullable: true;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Enumerates current processes and updates or creates ProcessEntry records keyed by PID and start time.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly cpuUsage?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPersonalData?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly memoryUsage?: ActionParam.PrimitiveType<'integer'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pid: ActionParam.PrimitiveType<'integer'>;

    readonly processName: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly snapshotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enumerates current processes and updates or creates ProcessEntry records keyed by PID and start time.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: refreshProcessList.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<refreshProcessList.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enumerates current processes and updates or creates ProcessEntry records keyed by PID and start time.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} [cpuUsage]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entryId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPersonalData]
 * @param {ActionParam.PrimitiveType<"integer">} [memoryUsage]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} pid
 * @param {ActionParam.PrimitiveType<"string">} processName
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [snapshotId]
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface refreshProcessList extends ActionDefinition<refreshProcessList.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshProcessList';
    description: 'Enumerates current processes and updates or creates ProcessEntry records keyed by PID and start time.';
    displayName: 'Refresh Process List';
    modifiedEntities: {
      ProcessEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: refreshProcessList.ParamsDefinition;
    rid: 'ri.action.refresh-process-list';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'refresh-process-list';

    signatures: refreshProcessList.Signatures;
  };
  apiName: 'refreshProcessList';
  type: 'action';
  unsanitizedApiName: 'refresh-process-list';
  osdkMetadata: typeof $osdkMetadata;
}

export const refreshProcessList: refreshProcessList = {
  apiName: 'refreshProcessList',
  type: 'action',
  unsanitizedApiName: 'refresh-process-list',
  osdkMetadata: $osdkMetadata,
};
