import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordAnimalConditionCheckin {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    animalId: {
      displayName: 'AnimalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    checkInTimestamp: {
      displayName: 'CheckInTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    conditionLogId: {
      displayName: 'ConditionLogId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    conditionScore: {
      displayName: 'ConditionScore';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    restPeriodHours: {
      displayName: 'RestPeriodHours';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    welfareDisposition: {
      displayName: 'WelfareDisposition';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Logs the condition of a draft animal before or after a trip. Welfare disposition is deferred to the operator.
   */
  export interface Params {
    readonly animalId: ActionParam.PrimitiveType<'string'>;

    readonly checkInTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly conditionLogId: ActionParam.PrimitiveType<'string'>;

    readonly conditionScore: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly restPeriodHours?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly welfareDisposition?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs the condition of a draft animal before or after a trip. Welfare disposition is deferred to the operator.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordAnimalConditionCheckin.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordAnimalConditionCheckin.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs the condition of a draft animal before or after a trip. Welfare disposition is deferred to the operator.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} animalId
 * @param {ActionParam.PrimitiveType<"timestamp">} checkInTimestamp
 * @param {ActionParam.PrimitiveType<"string">} conditionLogId
 * @param {ActionParam.PrimitiveType<"integer">} conditionScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [restPeriodHours]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [welfareDisposition]
 */
export interface recordAnimalConditionCheckin extends ActionDefinition<recordAnimalConditionCheckin.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordAnimalConditionCheckin';
    description: 'Logs the condition of a draft animal before or after a trip. Welfare disposition is deferred to the operator.';
    displayName: 'Record Animal Condition Check-In';
    modifiedEntities: {
      AnimalConditionLog: {
        created: true;
        modified: false;
      };
    };
    parameters: recordAnimalConditionCheckin.ParamsDefinition;
    rid: 'ri.action.record-animal-condition-checkin';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-animal-condition-checkin';

    signatures: recordAnimalConditionCheckin.Signatures;
  };
  apiName: 'recordAnimalConditionCheckin';
  type: 'action';
  unsanitizedApiName: 'record-animal-condition-checkin';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordAnimalConditionCheckin: recordAnimalConditionCheckin = {
  apiName: 'recordAnimalConditionCheckin',
  type: 'action',
  unsanitizedApiName: 'record-animal-condition-checkin',
  osdkMetadata: $osdkMetadata,
};
