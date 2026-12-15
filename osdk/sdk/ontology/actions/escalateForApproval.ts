import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateForApproval {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalRequired: {
      displayName: 'ApprovalRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionOutcome: {
      displayName: 'DecisionOutcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionTimestamp: {
      displayName: 'DecisionTimestamp';
      multiplicity: false;
      nullable: true;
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
    governorRationale: {
      displayName: 'GovernorRationale';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isHardHold: {
      displayName: 'IsHardHold';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Flags a governor decision record as requiring human-in-the-loop approval before commit.
   */
  export interface Params {
    readonly approvalRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionOutcome: ActionParam.PrimitiveType<'string'>;

    readonly decisionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorRationale: ActionParam.PrimitiveType<'string'>;

    readonly isHardHold: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags a governor decision record as requiring human-in-the-loop approval before commit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateForApproval.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateForApproval.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flags a governor decision record as requiring human-in-the-loop approval before commit.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [approvalRequired]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionOutcome
 * @param {ActionParam.PrimitiveType<"timestamp">} [decisionTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorRationale
 * @param {ActionParam.PrimitiveType<"boolean">} isHardHold
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateForApproval extends ActionDefinition<escalateForApproval.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateForApproval';
    description: 'Flags a governor decision record as requiring human-in-the-loop approval before commit.';
    displayName: 'Escalate for Approval';
    modifiedEntities: {
      GovernorDecisionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateForApproval.ParamsDefinition;
    rid: 'ri.action.escalate-for-approval';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-for-approval';

    signatures: escalateForApproval.Signatures;
  };
  apiName: 'escalateForApproval';
  type: 'action';
  unsanitizedApiName: 'escalate-for-approval';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateForApproval: escalateForApproval = {
  apiName: 'escalateForApproval',
  type: 'action',
  unsanitizedApiName: 'escalate-for-approval',
  osdkMetadata: $osdkMetadata,
};
