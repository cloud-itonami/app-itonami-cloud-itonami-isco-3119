import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logAnalyticalResult {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    calibrationId: {
      displayName: 'CalibrationId';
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
    escalationRequired: {
      displayName: 'EscalationRequired';
      multiplicity: false;
      nullable: true;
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
    isWithinSpec: {
      displayName: 'IsWithinSpec';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    loggedAt: {
      displayName: 'LoggedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    measuredValue: {
      displayName: 'MeasuredValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    resultId: {
      displayName: 'ResultId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    specificationRange: {
      displayName: 'SpecificationRange';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitOfMeasure: {
      displayName: 'UnitOfMeasure';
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
  };

  /**
   * Records a measured result from a test protocol execution with specification comparison.
   */
  export interface Params {
    readonly calibrationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly escalationRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isWithinSpec?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly loggedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly measuredValue: ActionParam.PrimitiveType<'double'>;

    readonly resultId: ActionParam.PrimitiveType<'string'>;

    readonly specificationRange: ActionParam.PrimitiveType<'string'>;

    readonly unitOfMeasure: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a measured result from a test protocol execution with specification comparison.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logAnalyticalResult.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logAnalyticalResult.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a measured result from a test protocol execution with specification comparison.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [calibrationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} [escalationRequired]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isWithinSpec]
 * @param {ActionParam.PrimitiveType<"timestamp">} [loggedAt]
 * @param {ActionParam.PrimitiveType<"double">} measuredValue
 * @param {ActionParam.PrimitiveType<"string">} resultId
 * @param {ActionParam.PrimitiveType<"string">} specificationRange
 * @param {ActionParam.PrimitiveType<"string">} unitOfMeasure
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logAnalyticalResult extends ActionDefinition<logAnalyticalResult.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logAnalyticalResult';
    description: 'Records a measured result from a test protocol execution with specification comparison.';
    displayName: 'Log Analytical Result';
    modifiedEntities: {
      ResultLog: {
        created: true;
        modified: false;
      };
    };
    parameters: logAnalyticalResult.ParamsDefinition;
    rid: 'ri.action.log-analytical-result';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-analytical-result';

    signatures: logAnalyticalResult.Signatures;
  };
  apiName: 'logAnalyticalResult';
  type: 'action';
  unsanitizedApiName: 'log-analytical-result';
  osdkMetadata: typeof $osdkMetadata;
}

export const logAnalyticalResult: logAnalyticalResult = {
  apiName: 'logAnalyticalResult',
  type: 'action',
  unsanitizedApiName: 'log-analytical-result',
  osdkMetadata: $osdkMetadata,
};
