import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleRepairTask {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    estimatedDurationMinutes: {
      displayName: 'EstimatedDurationMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    priorityLevel: {
      displayName: 'PriorityLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledStart: {
      displayName: 'ScheduledStart';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    taskDescription: {
      displayName: 'TaskDescription';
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
   * Creates or updates a repair task within a workshop schedule, setting priority, duration, and start time.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedDurationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly priorityLevel: ActionParam.PrimitiveType<'string'>;

    readonly scheduledStart?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly taskDescription: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a repair task within a workshop schedule, setting priority, duration, and start time.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleRepairTask.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleRepairTask.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a repair task within a workshop schedule, setting priority, duration, and start time.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} estimatedDurationMinutes
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} priorityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledStart]
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"string">} taskDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleRepairTask extends ActionDefinition<scheduleRepairTask.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleRepairTask';
    description: 'Creates or updates a repair task within a workshop schedule, setting priority, duration, and start time.';
    displayName: 'Schedule Repair Task';
    modifiedEntities: {
      RepairTask: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleRepairTask.ParamsDefinition;
    rid: 'ri.action.schedule-repair-task';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-repair-task';

    signatures: scheduleRepairTask.Signatures;
  };
  apiName: 'scheduleRepairTask';
  type: 'action';
  unsanitizedApiName: 'schedule-repair-task';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleRepairTask: scheduleRepairTask = {
  apiName: 'scheduleRepairTask',
  type: 'action',
  unsanitizedApiName: 'schedule-repair-task',
  osdkMetadata: $osdkMetadata,
};
