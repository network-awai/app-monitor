import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishAiueosCapability {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capabilityName: {
      displayName: 'CapabilityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationStatus: {
      displayName: 'PublicationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceEdnPath: {
      displayName: 'SourceEdnPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    wasmArtifactPath: {
      displayName: 'WasmArtifactPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Mark a WASM capability artifact as published, recording the publication timestamp.
   */
  export interface Params {
    readonly capabilityName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly publicationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly publishedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceEdnPath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wasmArtifactPath: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a WASM capability artifact as published, recording the publication timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishAiueosCapability.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishAiueosCapability.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a WASM capability artifact as published, recording the publication timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} capabilityName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [publicationStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [publishedAt]
 * @param {ActionParam.PrimitiveType<"string">} sourceEdnPath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} wasmArtifactPath
 */
export interface publishAiueosCapability extends ActionDefinition<publishAiueosCapability.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishAiueosCapability';
    description: 'Mark a WASM capability artifact as published, recording the publication timestamp.';
    displayName: 'Publish AIUEOS Capability';
    modifiedEntities: {
      AiueosCapability: {
        created: true;
        modified: false;
      };
    };
    parameters: publishAiueosCapability.ParamsDefinition;
    rid: 'ri.action.publish-aiueos-capability';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-aiueos-capability';

    signatures: publishAiueosCapability.Signatures;
  };
  apiName: 'publishAiueosCapability';
  type: 'action';
  unsanitizedApiName: 'publish-aiueos-capability';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishAiueosCapability: publishAiueosCapability = {
  apiName: 'publishAiueosCapability',
  type: 'action',
  unsanitizedApiName: 'publish-aiueos-capability',
  osdkMetadata: $osdkMetadata,
};
