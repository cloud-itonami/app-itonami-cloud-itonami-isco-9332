import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TripRecord } from './TripRecord.js';
import type { GovernorGateEvent } from './GovernorGateEvent.js';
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

export namespace RouteAssignment {
  export type PropertyKeys =
    | 'assignmentId'
    | 'assignmentTimestamp'
    | 'createdAt'
    | 'egressPermitted'
    | 'estimatedDurationHours'
    | 'executionMode'
    | 'gateEventId'
    | 'governanceStatus'
    | 'governorApprovalStatus'
    | 'isFinalized'
    | 'proposedRouteDistanceKm'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governorGateEvents: $SingleLinkAccessor<GovernorGateEvent>;
    readonly tripRecords: TripRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssignmentId'
     */
    readonly assignmentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AssignmentTimestamp'
     */
    readonly assignmentTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimatedDurationHours'
     */
    readonly estimatedDurationHours: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GateEventId'
     */
    readonly gateEventId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorApprovalStatus'
     */
    readonly governorApprovalStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsFinalized'
     */
    readonly isFinalized: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposedRouteDistanceKm'
     */
    readonly proposedRouteDistanceKm: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RouteAssignment, RouteAssignment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RouteAssignment.Props = keyof RouteAssignment.Props,
  > = $Osdk.Instance<RouteAssignment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RouteAssignment.Props = keyof RouteAssignment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RouteAssignment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RouteAssignment';
  primaryKeyApiName: 'assignmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RouteAssignment.ObjectSet;
    props: RouteAssignment.Props;
    linksType: RouteAssignment.Links;
    strictProps: RouteAssignment.StrictProps;
    requiredProps: 'assignmentId';
    apiName: 'RouteAssignment';
    description: 'A proposed route assignment linking a driver to a trip; the actor may propose but never finalizes navigation decisions.';
    displayName: 'Route Assignment';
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
      governorGateEvents: $ObjectMetadata.Link<GovernorGateEvent, false>;
      tripRecords: $ObjectMetadata.Link<TripRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'assignmentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssignmentId'
       */
      assignmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssignmentTimestamp'
       */
      assignmentTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedDurationHours'
       */
      estimatedDurationHours: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GateEventId'
       */
      gateEventId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorApprovalStatus'
       */
      governorApprovalStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsFinalized'
       */
      isFinalized: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposedRouteDistanceKm'
       */
      proposedRouteDistanceKm: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.RouteAssignment';
    status: 'ACTIVE';
    titleProperty: 'assignmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const RouteAssignment = {
  type: 'object',
  apiName: 'RouteAssignment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'assignmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RouteAssignment',
  },
} satisfies RouteAssignment & { internalDoNotUseMetadata: { rid: string } } as RouteAssignment;
