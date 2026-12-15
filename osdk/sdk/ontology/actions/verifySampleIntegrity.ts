import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifySampleIntegrity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    chainOfCustody: {
      displayName: 'ChainOfCustody';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    collectedAt: {
      displayName: 'CollectedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isOutOfSpec: {
      displayName: 'IsOutOfSpec';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    protocolId: {
      displayName: 'ProtocolId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sampleId: {
      displayName: 'SampleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sampleType: {
      displayName: 'SampleType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceFacility: {
      displayName: 'SourceFacility';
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
    verificationStatus: {
      displayName: 'VerificationStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks a sample record as verified after chain-of-custody and physical inspection checks pass.
   */
  export interface Params {
    readonly chainOfCustody?: ActionParam.PrimitiveType<'string'> | null;

    readonly collectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOutOfSpec?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly protocolId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sampleId: ActionParam.PrimitiveType<'string'>;

    readonly sampleType: ActionParam.PrimitiveType<'string'>;

    readonly sourceFacility: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationStatus: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a sample record as verified after chain-of-custody and physical inspection checks pass.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifySampleIntegrity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifySampleIntegrity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a sample record as verified after chain-of-custody and physical inspection checks pass.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [chainOfCustody]
 * @param {ActionParam.PrimitiveType<"timestamp">} [collectedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOutOfSpec]
 * @param {ActionParam.PrimitiveType<"string">} [protocolId]
 * @param {ActionParam.PrimitiveType<"string">} sampleId
 * @param {ActionParam.PrimitiveType<"string">} sampleType
 * @param {ActionParam.PrimitiveType<"string">} sourceFacility
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verificationStatus
 */
export interface verifySampleIntegrity extends ActionDefinition<verifySampleIntegrity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifySampleIntegrity';
    description: 'Marks a sample record as verified after chain-of-custody and physical inspection checks pass.';
    displayName: 'Verify Sample Integrity';
    modifiedEntities: {
      SampleRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifySampleIntegrity.ParamsDefinition;
    rid: 'ri.action.verify-sample-integrity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-sample-integrity';

    signatures: verifySampleIntegrity.Signatures;
  };
  apiName: 'verifySampleIntegrity';
  type: 'action';
  unsanitizedApiName: 'verify-sample-integrity';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifySampleIntegrity: verifySampleIntegrity = {
  apiName: 'verifySampleIntegrity',
  type: 'action',
  unsanitizedApiName: 'verify-sample-integrity',
  osdkMetadata: $osdkMetadata,
};
