import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logHarnessMaintenance {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    harnessType: {
      displayName: 'HarnessType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastInspectionDate: {
      displayName: 'LastInspectionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    maintenanceId: {
      displayName: 'MaintenanceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    maintenanceNotes: {
      displayName: 'MaintenanceNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repairCostYen: {
      displayName: 'RepairCostYen';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Records an inspection or repair event for vehicle harness equipment.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly harnessType: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastInspectionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly maintenanceId: ActionParam.PrimitiveType<'string'>;

    readonly maintenanceNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly repairCostYen: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records an inspection or repair event for vehicle harness equipment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logHarnessMaintenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logHarnessMaintenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records an inspection or repair event for vehicle harness equipment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} harnessType
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastInspectionDate
 * @param {ActionParam.PrimitiveType<"string">} maintenanceId
 * @param {ActionParam.PrimitiveType<"string">} [maintenanceNotes]
 * @param {ActionParam.PrimitiveType<"double">} repairCostYen
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logHarnessMaintenance extends ActionDefinition<logHarnessMaintenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logHarnessMaintenance';
    description: 'Records an inspection or repair event for vehicle harness equipment.';
    displayName: 'Log Harness Maintenance';
    modifiedEntities: {
      HarnessMaintenanceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logHarnessMaintenance.ParamsDefinition;
    rid: 'ri.action.log-harness-maintenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-harness-maintenance';

    signatures: logHarnessMaintenance.Signatures;
  };
  apiName: 'logHarnessMaintenance';
  type: 'action';
  unsanitizedApiName: 'log-harness-maintenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const logHarnessMaintenance: logHarnessMaintenance = {
  apiName: 'logHarnessMaintenance',
  type: 'action',
  unsanitizedApiName: 'log-harness-maintenance',
  osdkMetadata: $osdkMetadata,
};
