import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revokeCapabilityGrant {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    grantedAt: {
      displayName: 'GrantedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    grantId: {
      displayName: 'GrantId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    grantScope: {
      displayName: 'GrantScope';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isRevoked: {
      displayName: 'IsRevoked';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    revokedAt: {
      displayName: 'RevokedAt';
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
   * Revokes an active capability grant, setting the revokedAt timestamp and isRevoked flag.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grantedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly grantId: ActionParam.PrimitiveType<'string'>;

    readonly grantScope?: ActionParam.PrimitiveType<'string'> | null;

    readonly isRevoked: ActionParam.PrimitiveType<'boolean'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly revokedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Revokes an active capability grant, setting the revokedAt timestamp and isRevoked flag.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeCapabilityGrant.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeCapabilityGrant.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Revokes an active capability grant, setting the revokedAt timestamp and isRevoked flag.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} grantedAt
 * @param {ActionParam.PrimitiveType<"string">} grantId
 * @param {ActionParam.PrimitiveType<"string">} [grantScope]
 * @param {ActionParam.PrimitiveType<"boolean">} isRevoked
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} revokedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revokeCapabilityGrant extends ActionDefinition<revokeCapabilityGrant.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeCapabilityGrant';
    description: 'Revokes an active capability grant, setting the revokedAt timestamp and isRevoked flag.';
    displayName: 'Revoke Capability Grant';
    modifiedEntities: {
      CapabilityGrant: {
        created: true;
        modified: false;
      };
    };
    parameters: revokeCapabilityGrant.ParamsDefinition;
    rid: 'ri.action.revoke-capability-grant';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-capability-grant';

    signatures: revokeCapabilityGrant.Signatures;
  };
  apiName: 'revokeCapabilityGrant';
  type: 'action';
  unsanitizedApiName: 'revoke-capability-grant';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeCapabilityGrant: revokeCapabilityGrant = {
  apiName: 'revokeCapabilityGrant',
  type: 'action',
  unsanitizedApiName: 'revoke-capability-grant',
  osdkMetadata: $osdkMetadata,
};
