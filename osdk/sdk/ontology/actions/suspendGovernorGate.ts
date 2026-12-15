import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace suspendGovernorGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governanceLevel: {
      displayName: 'GovernanceLevel';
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    integrityChecksFailed: {
      displayName: 'IntegrityChecksFailed';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    integrityChecksPassed: {
      displayName: 'IntegrityChecksPassed';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    isGovernorActive: {
      displayName: 'IsGovernorActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastReviewAt: {
      displayName: 'LastReviewAt';
      multiplicity: false;
      nullable: true;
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
   * Suspends the governor's enforcement gate for maintenance or audit review.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceLevel: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId: ActionParam.PrimitiveType<'string'>;

    readonly integrityChecksFailed: ActionParam.PrimitiveType<'integer'>;

    readonly integrityChecksPassed: ActionParam.PrimitiveType<'integer'>;

    readonly isGovernorActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastReviewAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Suspends the governor's enforcement gate for maintenance or audit review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: suspendGovernorGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<suspendGovernorGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Suspends the governor's enforcement gate for maintenance or audit review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceLevel
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorId
 * @param {ActionParam.PrimitiveType<"integer">} integrityChecksFailed
 * @param {ActionParam.PrimitiveType<"integer">} integrityChecksPassed
 * @param {ActionParam.PrimitiveType<"boolean">} [isGovernorActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastReviewAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface suspendGovernorGate extends ActionDefinition<suspendGovernorGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'suspendGovernorGate';
    description: "Suspends the governor's enforcement gate for maintenance or audit review.";
    displayName: 'Suspend Governor Gate';
    modifiedEntities: {
      EngineeringGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: suspendGovernorGate.ParamsDefinition;
    rid: 'ri.action.suspend-governor-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'suspend-governor-gate';

    signatures: suspendGovernorGate.Signatures;
  };
  apiName: 'suspendGovernorGate';
  type: 'action';
  unsanitizedApiName: 'suspend-governor-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const suspendGovernorGate: suspendGovernorGate = {
  apiName: 'suspendGovernorGate',
  type: 'action',
  unsanitizedApiName: 'suspend-governor-gate',
  osdkMetadata: $osdkMetadata,
};
