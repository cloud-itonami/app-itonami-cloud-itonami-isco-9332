import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DriverRosterEntry } from './DriverRosterEntry.js';
import type { RouteAssignment } from './RouteAssignment.js';
import type { HarnessMaintenanceRecord } from './HarnessMaintenanceRecord.js';
import type { AnimalConditionLog } from './AnimalConditionLog.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TripRecord {
  export type PropertyKeys =
    | 'animalConditionCheckIn'
    | 'assignmentId'
    | 'cargoWeightKg'
    | 'conditionLogId'
    | 'createdAt'
    | 'destinationLocation'
    | 'dispatchTimestamp'
    | 'egressPermitted'
    | 'executionMode'
    | 'fareAmount'
    | 'governanceStatus'
    | 'maintenanceId'
    | 'originLocation'
    | 'tripId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly animalConditionLogs: $SingleLinkAccessor<AnimalConditionLog>;
    readonly driverRosterEntries: DriverRosterEntry.ObjectSet;
    readonly harnessMaintenanceRecords: $SingleLinkAccessor<HarnessMaintenanceRecord>;
    readonly routeAssignments: $SingleLinkAccessor<RouteAssignment>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnimalConditionCheckIn'
     */
    readonly animalConditionCheckIn: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AssignmentId'
     */
    readonly assignmentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CargoWeightKg'
     */
    readonly cargoWeightKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConditionLogId'
     */
    readonly conditionLogId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DestinationLocation'
     */
    readonly destinationLocation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DispatchTimestamp'
     */
    readonly dispatchTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FareAmount'
     */
    readonly fareAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaintenanceId'
     */
    readonly maintenanceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OriginLocation'
     */
    readonly originLocation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TripId'
     */
    readonly tripId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TripRecord, TripRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TripRecord.Props = keyof TripRecord.Props,
  > = $Osdk.Instance<TripRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TripRecord.Props = keyof TripRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TripRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TripRecord';
  primaryKeyApiName: 'tripId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TripRecord.ObjectSet;
    props: TripRecord.Props;
    linksType: TripRecord.Links;
    strictProps: TripRecord.StrictProps;
    requiredProps: 'tripId';
    apiName: 'TripRecord';
    description: 'A dispatched trip for an animal-drawn vehicle, tracking fare, cargo, and animal-condition check-in status.';
    displayName: 'Trip Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      animalConditionLogs: $ObjectMetadata.Link<AnimalConditionLog, false>;
      driverRosterEntries: $ObjectMetadata.Link<DriverRosterEntry, true>;
      harnessMaintenanceRecords: $ObjectMetadata.Link<HarnessMaintenanceRecord, false>;
      routeAssignments: $ObjectMetadata.Link<RouteAssignment, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'tripId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnimalConditionCheckIn'
       */
      animalConditionCheckIn: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssignmentId'
       */
      assignmentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CargoWeightKg'
       */
      cargoWeightKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConditionLogId'
       */
      conditionLogId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DestinationLocation'
       */
      destinationLocation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispatchTimestamp'
       */
      dispatchTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FareAmount'
       */
      fareAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaintenanceId'
       */
      maintenanceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OriginLocation'
       */
      originLocation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TripId'
       */
      tripId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TripRecord';
    status: 'ACTIVE';
    titleProperty: 'tripId';
    type: 'object';
    visibility: undefined;
  };
}

export const TripRecord = {
  type: 'object',
  apiName: 'TripRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'tripId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TripRecord',
  },
} satisfies TripRecord & { internalDoNotUseMetadata: { rid: string } } as TripRecord;
