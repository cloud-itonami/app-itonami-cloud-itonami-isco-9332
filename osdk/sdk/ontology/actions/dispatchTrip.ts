import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchTrip {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    animalConditionCheckIn: {
      displayName: 'AnimalConditionCheckIn';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    assignmentId: {
      displayName: 'AssignmentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    cargoWeightKg: {
      displayName: 'CargoWeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    conditionLogId: {
      displayName: 'ConditionLogId';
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
    destinationLocation: {
      displayName: 'DestinationLocation';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    dispatchTimestamp: {
      displayName: 'DispatchTimestamp';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fareAmount: {
      displayName: 'FareAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    maintenanceId: {
      displayName: 'MaintenanceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    originLocation: {
      displayName: 'OriginLocation';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tripId: {
      displayName: 'TripId';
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
   * Creates a new trip record with fare, cargo, and animal-condition check-in data. The actor dispatches but does not finalize navigation.
   */
  export interface Params {
    readonly animalConditionCheckIn: ActionParam.PrimitiveType<'boolean'>;

    readonly assignmentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly cargoWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly conditionLogId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationLocation?: ActionParam.PrimitiveType<'string'> | null;

    readonly dispatchTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fareAmount: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly maintenanceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly originLocation?: ActionParam.PrimitiveType<'string'> | null;

    readonly tripId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new trip record with fare, cargo, and animal-condition check-in data. The actor dispatches but does not finalize navigation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchTrip.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchTrip.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new trip record with fare, cargo, and animal-condition check-in data. The actor dispatches but does not finalize navigation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} animalConditionCheckIn
 * @param {ActionParam.PrimitiveType<"string">} [assignmentId]
 * @param {ActionParam.PrimitiveType<"double">} cargoWeightKg
 * @param {ActionParam.PrimitiveType<"string">} [conditionLogId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [destinationLocation]
 * @param {ActionParam.PrimitiveType<"timestamp">} [dispatchTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} fareAmount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [maintenanceId]
 * @param {ActionParam.PrimitiveType<"string">} [originLocation]
 * @param {ActionParam.PrimitiveType<"string">} tripId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchTrip extends ActionDefinition<dispatchTrip.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchTrip';
    description: 'Creates a new trip record with fare, cargo, and animal-condition check-in data. The actor dispatches but does not finalize navigation.';
    displayName: 'Dispatch Trip';
    modifiedEntities: {
      TripRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchTrip.ParamsDefinition;
    rid: 'ri.action.dispatch-trip';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-trip';

    signatures: dispatchTrip.Signatures;
  };
  apiName: 'dispatchTrip';
  type: 'action';
  unsanitizedApiName: 'dispatch-trip';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchTrip: dispatchTrip = {
  apiName: 'dispatchTrip',
  type: 'action',
  unsanitizedApiName: 'dispatch-trip',
  osdkMetadata: $osdkMetadata,
};
