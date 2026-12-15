import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateDriverAvailability {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    availabilityStatus: {
      displayName: 'AvailabilityStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    certificationLevel: {
      displayName: 'CertificationLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    driverName: {
      displayName: 'DriverName';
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
    lastSafetyCheckDate: {
      displayName: 'LastSafetyCheckDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    rosterEntryId: {
      displayName: 'RosterEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tripId: {
      displayName: 'TripId';
      multiplicity: false;
      nullable: true;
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
    yearsOfExperience: {
      displayName: 'YearsOfExperience';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Updates the availability status of a driver roster entry (available, on-trip, or off-duty).
   */
  export interface Params {
    readonly availabilityStatus: ActionParam.PrimitiveType<'string'>;

    readonly certificationLevel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly driverName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastSafetyCheckDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly rosterEntryId: ActionParam.PrimitiveType<'string'>;

    readonly tripId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly yearsOfExperience?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the availability status of a driver roster entry (available, on-trip, or off-duty).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateDriverAvailability.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateDriverAvailability.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the availability status of a driver roster entry (available, on-trip, or off-duty).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} availabilityStatus
 * @param {ActionParam.PrimitiveType<"string">} certificationLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} driverName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSafetyCheckDate]
 * @param {ActionParam.PrimitiveType<"string">} rosterEntryId
 * @param {ActionParam.PrimitiveType<"string">} [tripId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [yearsOfExperience]
 */
export interface updateDriverAvailability extends ActionDefinition<updateDriverAvailability.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateDriverAvailability';
    description: 'Updates the availability status of a driver roster entry (available, on-trip, or off-duty).';
    displayName: 'Update Driver Availability';
    modifiedEntities: {
      DriverRosterEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: updateDriverAvailability.ParamsDefinition;
    rid: 'ri.action.update-driver-availability';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-driver-availability';

    signatures: updateDriverAvailability.Signatures;
  };
  apiName: 'updateDriverAvailability';
  type: 'action';
  unsanitizedApiName: 'update-driver-availability';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateDriverAvailability: updateDriverAvailability = {
  apiName: 'updateDriverAvailability',
  type: 'action',
  unsanitizedApiName: 'update-driver-availability',
  osdkMetadata: $osdkMetadata,
};
