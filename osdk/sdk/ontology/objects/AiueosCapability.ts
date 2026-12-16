import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CapabilityGrant } from './CapabilityGrant.js';
import type { BlueprintRegistryEntry } from './BlueprintRegistryEntry.js';
import type { MonitorTestSuite } from './MonitorTestSuite.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace AiueosCapability {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'capabilityId'
    | 'capabilityName'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'grantId'
    | 'isPublished'
    | 'ontologyVerificationState'
    | 'registryEntryId'
    | 'repositoryAnchorId'
    | 'statusLabel'
    | 'suiteId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly capability: $SingleLinkAccessor<CapabilityGrant>;
    readonly registryEntry: $SingleLinkAccessor<BlueprintRegistryEntry>;
    readonly testSuite: $SingleLinkAccessor<MonitorTestSuite>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CapabilityId'
     */
    readonly capabilityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CapabilityName'
     */
    readonly capabilityName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GrantId'
     */
    readonly grantId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsPublished'
     */
    readonly isPublished: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistryEntryId'
     */
    readonly registryEntryId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatusLabel'
     */
    readonly statusLabel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SuiteId'
     */
    readonly suiteId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AiueosCapability, AiueosCapability.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AiueosCapability.Props = keyof AiueosCapability.Props,
  > = $Osdk.Instance<AiueosCapability, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AiueosCapability.Props = keyof AiueosCapability.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AiueosCapability extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AiueosCapability';
  primaryKeyApiName: 'capabilityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AiueosCapability.ObjectSet;
    props: AiueosCapability.Props;
    linksType: AiueosCapability.Links;
    strictProps: AiueosCapability.StrictProps;
    requiredProps: 'capabilityId';
    apiName: 'AiueosCapability';
    description: 'A registered capability within the AIUEOS catalog that can be granted to consumers, with execution mode and egress posture controls.';
    displayName: 'AIUEOS Capability';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      capability: $ObjectMetadata.Link<CapabilityGrant, false>;
      registryEntry: $ObjectMetadata.Link<BlueprintRegistryEntry, false>;
      testSuite: $ObjectMetadata.Link<MonitorTestSuite, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'capabilityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CapabilityId'
       */
      capabilityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CapabilityName'
       */
      capabilityName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GrantId'
       */
      grantId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsPublished'
       */
      isPublished: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistryEntryId'
       */
      registryEntryId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatusLabel'
       */
      statusLabel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SuiteId'
       */
      suiteId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.AiueosCapability';
    status: 'ACTIVE';
    titleProperty: 'capabilityId';
    type: 'object';
    visibility: undefined;
  };
}

export const AiueosCapability = {
  type: 'object',
  apiName: 'AiueosCapability',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'capabilityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AiueosCapability',
  },
} satisfies AiueosCapability & { internalDoNotUseMetadata: { rid: string } } as AiueosCapability;
