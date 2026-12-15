import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TestProtocol } from './TestProtocol.js';
import type { EngineeringGovernor } from './EngineeringGovernor.js';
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

export namespace LabAdvisorActor {
  export type PropertyKeys =
    | 'actorId'
    | 'actorRole'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorGateStatus'
    | 'governorId'
    | 'isEscalationActive'
    | 'lastActiveAt'
    | 'proposalCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly engineeringGovernors: $SingleLinkAccessor<EngineeringGovernor>;
    readonly testProtocols: TestProtocol.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActorId'
     */
    readonly actorId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ActorRole'
     */
    readonly actorRole: $PropType['string'] | undefined;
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
     *   display name: 'GovernorGateStatus'
     */
    readonly governorGateStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorId'
     */
    readonly governorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsEscalationActive'
     */
    readonly isEscalationActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastActiveAt'
     */
    readonly lastActiveAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposalCount'
     */
    readonly proposalCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<LabAdvisorActor, LabAdvisorActor.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LabAdvisorActor.Props = keyof LabAdvisorActor.Props,
  > = $Osdk.Instance<LabAdvisorActor, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LabAdvisorActor.Props = keyof LabAdvisorActor.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LabAdvisorActor extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LabAdvisorActor';
  primaryKeyApiName: 'actorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LabAdvisorActor.ObjectSet;
    props: LabAdvisorActor.Props;
    linksType: LabAdvisorActor.Links;
    strictProps: LabAdvisorActor.StrictProps;
    requiredProps: 'actorId';
    apiName: 'LabAdvisorActor';
    description: 'The autonomous lab advisor entity that proposes test protocols, sample analyses, and calibration schedules.';
    displayName: 'Lab Advisor Actor';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      engineeringGovernors: $ObjectMetadata.Link<EngineeringGovernor, false>;
      testProtocols: $ObjectMetadata.Link<TestProtocol, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'actorId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActorId'
       */
      actorId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ActorRole'
       */
      actorRole: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernorGateStatus'
       */
      governorGateStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorId'
       */
      governorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsEscalationActive'
       */
      isEscalationActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastActiveAt'
       */
      lastActiveAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposalCount'
       */
      proposalCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.LabAdvisorActor';
    status: 'ACTIVE';
    titleProperty: 'actorId';
    type: 'object';
    visibility: undefined;
  };
}

export const LabAdvisorActor = {
  type: 'object',
  apiName: 'LabAdvisorActor',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'actorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LabAdvisorActor',
  },
} satisfies LabAdvisorActor & { internalDoNotUseMetadata: { rid: string } } as LabAdvisorActor;
