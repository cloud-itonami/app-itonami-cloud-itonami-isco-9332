import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TripRecord } from './TripRecord.js';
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

export namespace DriverRosterEntry {
  export type PropertyKeys =
    | 'availabilityStatus'
    | 'certificationLevel'
    | 'createdAt'
    | 'driverName'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastSafetyCheckDate'
    | 'rosterEntryId'
    | 'tripId'
    | 'updatedAt'
    | 'validationDigest'
    | 'yearsOfExperience';

  export interface Links {
    readonly tripRecords: $SingleLinkAccessor<TripRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AvailabilityStatus'
     */
    readonly availabilityStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CertificationLevel'
     */
    readonly certificationLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DriverName'
     */
    readonly driverName: $PropType['string'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastSafetyCheckDate'
     */
    readonly lastSafetyCheckDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RosterEntryId'
     */
    readonly rosterEntryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TripId'
     */
    readonly tripId: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'YearsOfExperience'
     */
    readonly yearsOfExperience: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DriverRosterEntry, DriverRosterEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DriverRosterEntry.Props = keyof DriverRosterEntry.Props,
  > = $Osdk.Instance<DriverRosterEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DriverRosterEntry.Props = keyof DriverRosterEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DriverRosterEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DriverRosterEntry';
  primaryKeyApiName: 'rosterEntryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DriverRosterEntry.ObjectSet;
    props: DriverRosterEntry.Props;
    linksType: DriverRosterEntry.Links;
    strictProps: DriverRosterEntry.StrictProps;
    requiredProps: 'rosterEntryId';
    apiName: 'DriverRosterEntry';
    description: 'A roster entry for a driver assigned to animal-drawn vehicle operations, including certification and availability status.';
    displayName: 'Driver Roster Entry';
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
      tripRecords: $ObjectMetadata.Link<TripRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'rosterEntryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AvailabilityStatus'
       */
      availabilityStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CertificationLevel'
       */
      certificationLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DriverName'
       */
      driverName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastSafetyCheckDate'
       */
      lastSafetyCheckDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RosterEntryId'
       */
      rosterEntryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TripId'
       */
      tripId: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'YearsOfExperience'
       */
      yearsOfExperience: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.DriverRosterEntry';
    status: 'ACTIVE';
    titleProperty: 'rosterEntryId';
    type: 'object';
    visibility: undefined;
  };
}

export const DriverRosterEntry = {
  type: 'object',
  apiName: 'DriverRosterEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'rosterEntryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DriverRosterEntry',
  },
} satisfies DriverRosterEntry & { internalDoNotUseMetadata: { rid: string } } as DriverRosterEntry;
