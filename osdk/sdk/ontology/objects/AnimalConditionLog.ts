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

export namespace AnimalConditionLog {
  export type PropertyKeys =
    | 'animalId'
    | 'checkInTimestamp'
    | 'conditionLogId'
    | 'conditionScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'restPeriodHours'
    | 'updatedAt'
    | 'validationDigest'
    | 'welfareDisposition';

  export interface Links {
    readonly tripRecords: TripRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnimalId'
     */
    readonly animalId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CheckInTimestamp'
     */
    readonly checkInTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConditionLogId'
     */
    readonly conditionLogId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ConditionScore'
     */
    readonly conditionScore: $PropType['integer'] | undefined;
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
     *   display name: 'RestPeriodHours'
     */
    readonly restPeriodHours: $PropType['integer'] | undefined;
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
     *   display name: 'WelfareDisposition'
     */
    readonly welfareDisposition: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AnimalConditionLog, AnimalConditionLog.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AnimalConditionLog.Props = keyof AnimalConditionLog.Props,
  > = $Osdk.Instance<AnimalConditionLog, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AnimalConditionLog.Props = keyof AnimalConditionLog.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AnimalConditionLog extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AnimalConditionLog';
  primaryKeyApiName: 'conditionLogId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AnimalConditionLog.ObjectSet;
    props: AnimalConditionLog.Props;
    linksType: AnimalConditionLog.Links;
    strictProps: AnimalConditionLog.StrictProps;
    requiredProps: 'conditionLogId';
    apiName: 'AnimalConditionLog';
    description: 'Check-in log recording the condition of draft animals before and after trips; welfare disposition is never decided by the actor.';
    displayName: 'Animal Condition Log';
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
      tripRecords: $ObjectMetadata.Link<TripRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'conditionLogId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnimalId'
       */
      animalId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckInTimestamp'
       */
      checkInTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConditionLogId'
       */
      conditionLogId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConditionScore'
       */
      conditionScore: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'RestPeriodHours'
       */
      restPeriodHours: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'WelfareDisposition'
       */
      welfareDisposition: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.AnimalConditionLog';
    status: 'ACTIVE';
    titleProperty: 'conditionLogId';
    type: 'object';
    visibility: undefined;
  };
}

export const AnimalConditionLog = {
  type: 'object',
  apiName: 'AnimalConditionLog',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'conditionLogId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AnimalConditionLog',
  },
} satisfies AnimalConditionLog & { internalDoNotUseMetadata: { rid: string } } as AnimalConditionLog;
