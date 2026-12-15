import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TestProtocol } from './TestProtocol.js';
import type { EquipmentCalibration } from './EquipmentCalibration.js';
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

export namespace ResultLog {
  export type PropertyKeys =
    | 'calibrationId'
    | 'createdAt'
    | 'egressPermitted'
    | 'escalationRequired'
    | 'executionMode'
    | 'governanceStatus'
    | 'isWithinSpec'
    | 'loggedAt'
    | 'measuredValue'
    | 'resultId'
    | 'specificationRange'
    | 'unitOfMeasure'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly equipmentCalibrations: $SingleLinkAccessor<EquipmentCalibration>;
    readonly testProtocols: TestProtocol.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CalibrationId'
     */
    readonly calibrationId: $PropType['string'] | undefined;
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
     *   display name: 'EscalationRequired'
     */
    readonly escalationRequired: $PropType['boolean'] | undefined;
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
     *   display name: 'IsWithinSpec'
     */
    readonly isWithinSpec: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LoggedAt'
     */
    readonly loggedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasuredValue'
     */
    readonly measuredValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResultId'
     */
    readonly resultId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SpecificationRange'
     */
    readonly specificationRange: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnitOfMeasure'
     */
    readonly unitOfMeasure: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ResultLog, ResultLog.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ResultLog.Props = keyof ResultLog.Props,
  > = $Osdk.Instance<ResultLog, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ResultLog.Props = keyof ResultLog.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ResultLog extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ResultLog';
  primaryKeyApiName: 'resultId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ResultLog.ObjectSet;
    props: ResultLog.Props;
    linksType: ResultLog.Links;
    strictProps: ResultLog.StrictProps;
    requiredProps: 'resultId';
    apiName: 'ResultLog';
    description: 'A logged analytical result from a test protocol execution, linked to sample and equipment data.';
    displayName: 'Result Log';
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
      equipmentCalibrations: $ObjectMetadata.Link<EquipmentCalibration, false>;
      testProtocols: $ObjectMetadata.Link<TestProtocol, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'resultId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CalibrationId'
       */
      calibrationId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EscalationRequired'
       */
      escalationRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'IsWithinSpec'
       */
      isWithinSpec: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LoggedAt'
       */
      loggedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasuredValue'
       */
      measuredValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResultId'
       */
      resultId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpecificationRange'
       */
      specificationRange: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnitOfMeasure'
       */
      unitOfMeasure: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ResultLog';
    status: 'ACTIVE';
    titleProperty: 'resultId';
    type: 'object';
    visibility: undefined;
  };
}

export const ResultLog = {
  type: 'object',
  apiName: 'ResultLog',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'resultId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ResultLog',
  },
} satisfies ResultLog & { internalDoNotUseMetadata: { rid: string } } as ResultLog;
