import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ResultLog } from './ResultLog.js';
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

export namespace EquipmentCalibration {
  export type PropertyKeys =
    | 'calibrationId'
    | 'calibrationStandard'
    | 'createdAt'
    | 'egressPermitted'
    | 'equipmentId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCalibrationValid'
    | 'lastCalibratedAt'
    | 'nextDueAt'
    | 'toleranceRange'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly resultLogs: ResultLog.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CalibrationId'
     */
    readonly calibrationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CalibrationStandard'
     */
    readonly calibrationStandard: $PropType['string'] | undefined;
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
     *   display name: 'EquipmentId'
     */
    readonly equipmentId: $PropType['string'] | undefined;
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
     *   display name: 'IsCalibrationValid'
     */
    readonly isCalibrationValid: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastCalibratedAt'
     */
    readonly lastCalibratedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NextDueAt'
     */
    readonly nextDueAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ToleranceRange'
     */
    readonly toleranceRange: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<EquipmentCalibration, EquipmentCalibration.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EquipmentCalibration.Props = keyof EquipmentCalibration.Props,
  > = $Osdk.Instance<EquipmentCalibration, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EquipmentCalibration.Props = keyof EquipmentCalibration.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EquipmentCalibration extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EquipmentCalibration';
  primaryKeyApiName: 'calibrationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EquipmentCalibration.ObjectSet;
    props: EquipmentCalibration.Props;
    linksType: EquipmentCalibration.Links;
    strictProps: EquipmentCalibration.StrictProps;
    requiredProps: 'calibrationId';
    apiName: 'EquipmentCalibration';
    description: 'A calibration event or schedule for lab instrumentation used in physical and engineering testing.';
    displayName: 'Equipment Calibration';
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
      resultLogs: $ObjectMetadata.Link<ResultLog, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'calibrationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CalibrationId'
       */
      calibrationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CalibrationStandard'
       */
      calibrationStandard: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EquipmentId'
       */
      equipmentId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsCalibrationValid'
       */
      isCalibrationValid: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastCalibratedAt'
       */
      lastCalibratedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NextDueAt'
       */
      nextDueAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ToleranceRange'
       */
      toleranceRange: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.EquipmentCalibration';
    status: 'ACTIVE';
    titleProperty: 'calibrationId';
    type: 'object';
    visibility: undefined;
  };
}

export const EquipmentCalibration = {
  type: 'object',
  apiName: 'EquipmentCalibration',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'calibrationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EquipmentCalibration',
  },
} satisfies EquipmentCalibration & { internalDoNotUseMetadata: { rid: string } } as EquipmentCalibration;
