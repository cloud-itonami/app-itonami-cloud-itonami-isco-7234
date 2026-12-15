import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateCrewCertification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeDuties: {
      displayName: 'ActiveDuties';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    certificationExpiry: {
      displayName: 'CertificationExpiry';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crewName: {
      displayName: 'CrewName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    hourlyRate: {
      displayName: 'HourlyRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    skillLevel: {
      displayName: 'SkillLevel';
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
   * Updates the certification expiry date and skill level for a repair crew member.
   */
  export interface Params {
    readonly activeDuties?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly certificationExpiry: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crewName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hourlyRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly skillLevel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the certification expiry date and skill level for a repair crew member.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateCrewCertification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateCrewCertification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the certification expiry date and skill level for a repair crew member.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [activeDuties]
 * @param {ActionParam.PrimitiveType<"timestamp">} certificationExpiry
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} crewName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [hourlyRate]
 * @param {ActionParam.PrimitiveType<"string">} skillLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateCrewCertification extends ActionDefinition<updateCrewCertification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateCrewCertification';
    description: 'Updates the certification expiry date and skill level for a repair crew member.';
    displayName: 'Update Crew Certification';
    modifiedEntities: {
      RepairCrewMember: {
        created: true;
        modified: false;
      };
    };
    parameters: updateCrewCertification.ParamsDefinition;
    rid: 'ri.action.update-crew-certification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-crew-certification';

    signatures: updateCrewCertification.Signatures;
  };
  apiName: 'updateCrewCertification';
  type: 'action';
  unsanitizedApiName: 'update-crew-certification';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateCrewCertification: updateCrewCertification = {
  apiName: 'updateCrewCertification',
  type: 'action',
  unsanitizedApiName: 'update-crew-certification',
  osdkMetadata: $osdkMetadata,
};
