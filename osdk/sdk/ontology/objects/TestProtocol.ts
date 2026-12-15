import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SampleRecord } from './SampleRecord.js';
import type { ResultLog } from './ResultLog.js';
import type { LabAdvisorActor } from './LabAdvisorActor.js';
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

export namespace TestProtocol {
  export type PropertyKeys =
    | 'actorId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorApprovalStatus'
    | 'isNovel'
    | 'methodology'
    | 'proposedBy'
    | 'protocolId'
    | 'protocolName'
    | 'resultId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly labAdvisorActors: $SingleLinkAccessor<LabAdvisorActor>;
    readonly resultLogs: $SingleLinkAccessor<ResultLog>;
    readonly sampleRecords: SampleRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActorId'
     */
    readonly actorId: $PropType['string'] | undefined;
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
     *   display name: 'GovernorApprovalStatus'
     */
    readonly governorApprovalStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsNovel'
     */
    readonly isNovel: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Methodology'
     */
    readonly methodology: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposedBy'
     */
    readonly proposedBy: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProtocolId'
     */
    readonly protocolId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProtocolName'
     */
    readonly protocolName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResultId'
     */
    readonly resultId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<TestProtocol, TestProtocol.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TestProtocol.Props = keyof TestProtocol.Props,
  > = $Osdk.Instance<TestProtocol, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TestProtocol.Props = keyof TestProtocol.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TestProtocol extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TestProtocol';
  primaryKeyApiName: 'protocolId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TestProtocol.ObjectSet;
    props: TestProtocol.Props;
    linksType: TestProtocol.Links;
    strictProps: TestProtocol.StrictProps;
    requiredProps: 'protocolId';
    apiName: 'TestProtocol';
    description: 'A routine or novel test protocol proposed by the lab advisor for execution by lab automation.';
    displayName: 'Test Protocol';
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
      labAdvisorActors: $ObjectMetadata.Link<LabAdvisorActor, false>;
      resultLogs: $ObjectMetadata.Link<ResultLog, false>;
      sampleRecords: $ObjectMetadata.Link<SampleRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'protocolId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActorId'
       */
      actorId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernorApprovalStatus'
       */
      governorApprovalStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsNovel'
       */
      isNovel: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Methodology'
       */
      methodology: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposedBy'
       */
      proposedBy: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProtocolId'
       */
      protocolId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProtocolName'
       */
      protocolName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResultId'
       */
      resultId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.TestProtocol';
    status: 'ACTIVE';
    titleProperty: 'protocolId';
    type: 'object';
    visibility: undefined;
  };
}

export const TestProtocol = {
  type: 'object',
  apiName: 'TestProtocol',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'protocolId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TestProtocol',
  },
} satisfies TestProtocol & { internalDoNotUseMetadata: { rid: string } } as TestProtocol;
