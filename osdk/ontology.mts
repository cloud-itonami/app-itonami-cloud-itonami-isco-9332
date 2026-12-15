import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-9332 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTripRecord = defineObject({
  apiName: "TripRecord",
  displayName: "Trip Record",
  pluralDisplayName: "Trip Records",
  description: "A dispatched trip for an animal-drawn vehicle, tracking fare, cargo, and animal-condition check-in status.",
  primaryKeyPropertyApiName: "tripId",
  titlePropertyApiName: "tripId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tripId: str(),
    fareAmount: dbl(),
    cargoWeightKg: dbl(),
    animalConditionCheckIn: bool(),
    dispatchTimestamp: ts(),
    originLocation: str(),
    destinationLocation: str(),
    assignmentId: str(),
    maintenanceId: str(),
    conditionLogId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDriverRosterEntry = defineObject({
  apiName: "DriverRosterEntry",
  displayName: "Driver Roster Entry",
  pluralDisplayName: "Driver Roster Entrys",
  description: "A roster entry for a driver assigned to animal-drawn vehicle operations, including certification and availability status.",
  primaryKeyPropertyApiName: "rosterEntryId",
  titlePropertyApiName: "rosterEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    rosterEntryId: str(),
    driverName: str(),
    certificationLevel: str(),
    availabilityStatus: str(),
    yearsOfExperience: int(),
    lastSafetyCheckDate: ts(),
    tripId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRouteAssignment = defineObject({
  apiName: "RouteAssignment",
  displayName: "Route Assignment",
  pluralDisplayName: "Route Assignments",
  description: "A proposed route assignment linking a driver to a trip; the actor may propose but never finalizes navigation decisions.",
  primaryKeyPropertyApiName: "assignmentId",
  titlePropertyApiName: "assignmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assignmentId: str(),
    proposedRouteDistanceKm: dbl(),
    estimatedDurationHours: dbl(),
    governorApprovalStatus: str(),
    isFinalized: bool(),
    assignmentTimestamp: ts(),
    gateEventId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHarnessMaintenanceRecord = defineObject({
  apiName: "HarnessMaintenanceRecord",
  displayName: "Harness Maintenance Record",
  pluralDisplayName: "Harness Maintenance Records",
  description: "Maintenance coordination record for vehicle harness and equipment, tracking inspection and repair cycles.",
  primaryKeyPropertyApiName: "maintenanceId",
  titlePropertyApiName: "maintenanceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    maintenanceId: str(),
    harnessType: str(),
    lastInspectionDate: ts(),
    repairCostYen: dbl(),
    isOperational: bool(),
    maintenanceNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnimalConditionLog = defineObject({
  apiName: "AnimalConditionLog",
  displayName: "Animal Condition Log",
  pluralDisplayName: "Animal Condition Logs",
  description: "Check-in log recording the condition of draft animals before and after trips; welfare disposition is never decided by the actor.",
  primaryKeyPropertyApiName: "conditionLogId",
  titlePropertyApiName: "conditionLogId",
  implementsInterfaces: interfaceMapping,
  properties: {
    conditionLogId: str(),
    animalId: str(),
    conditionScore: int(),
    checkInTimestamp: ts(),
    welfareDisposition: str(),
    restPeriodHours: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorGateEvent = defineObject({
  apiName: "GovernorGateEvent",
  displayName: "Governor Gate Event",
  pluralDisplayName: "Governor Gate Events",
  description: "An audit-ledger event recording governor-gated decisions, approvals, and rejections within the dispatch system.",
  primaryKeyPropertyApiName: "gateEventId",
  titlePropertyApiName: "gateEventId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateEventId: str(),
    eventType: str(),
    actorId: str(),
    governorDecision: str(),
    eventTimestamp: ts(),
    auditHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTripAssignedToDriver = defineLink({
  apiName: "tripAssignedToDriver",
  one: {
    object: objTripRecord,
    metadata: {
      apiName: "driverRosterEntries",
      displayName: "driverRosterEntries",
      pluralDisplayName: "driverRosterEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDriverRosterEntry,
    metadata: {
      apiName: "tripRecords",
      displayName: "tripRecords",
      pluralDisplayName: "tripRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tripId",
});

export const linkRouteAssignmentForTrip = defineLink({
  apiName: "routeAssignmentForTrip",
  one: {
    object: objRouteAssignment,
    metadata: {
      apiName: "tripRecords",
      displayName: "tripRecords",
      pluralDisplayName: "tripRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTripRecord,
    metadata: {
      apiName: "routeAssignments",
      displayName: "routeAssignments",
      pluralDisplayName: "routeAssignments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assignmentId",
});

export const linkHarnessUsedInTrip = defineLink({
  apiName: "harnessUsedInTrip",
  one: {
    object: objHarnessMaintenanceRecord,
    metadata: {
      apiName: "tripRecords",
      displayName: "tripRecords",
      pluralDisplayName: "tripRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTripRecord,
    metadata: {
      apiName: "harnessMaintenanceRecords",
      displayName: "harnessMaintenanceRecords",
      pluralDisplayName: "harnessMaintenanceRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "maintenanceId",
});

export const linkAnimalConditionForTrip = defineLink({
  apiName: "animalConditionForTrip",
  one: {
    object: objAnimalConditionLog,
    metadata: {
      apiName: "tripRecords",
      displayName: "tripRecords",
      pluralDisplayName: "tripRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTripRecord,
    metadata: {
      apiName: "animalConditionLogs",
      displayName: "animalConditionLogs",
      pluralDisplayName: "animalConditionLogs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "conditionLogId",
});

export const linkGovernorGateForRouteAssignment = defineLink({
  apiName: "governorGateForRouteAssignment",
  one: {
    object: objGovernorGateEvent,
    metadata: {
      apiName: "routeAssignments",
      displayName: "routeAssignments",
      pluralDisplayName: "routeAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRouteAssignment,
    metadata: {
      apiName: "governorGateEvents",
      displayName: "governorGateEvents",
      pluralDisplayName: "governorGateEvents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "gateEventId",
});

export const actionDispatchTrip = defineCreateObjectAction({
  objectType: objTripRecord,
  apiName: "dispatch-trip",
  displayName: "Dispatch Trip",
  description: "Creates a new trip record with fare, cargo, and animal-condition check-in data. The actor dispatches but does not finalize navigation.",
  status: "active",
  parameterConfiguration: {
    tripId: reqStr(),
    fareAmount: reqDbl(),
    cargoWeightKg: reqDbl(),
    animalConditionCheckIn: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeRouteAssignment = defineCreateObjectAction({
  objectType: objRouteAssignment,
  apiName: "propose-route-assignment",
  displayName: "Propose Route Assignment",
  description: "Creates a proposed route assignment linking a driver to a trip. The actor proposes only; finalization requires governor approval.",
  status: "active",
  parameterConfiguration: {
    assignmentId: reqStr(),
    proposedRouteDistanceKm: reqDbl(),
    estimatedDurationHours: reqDbl(),
    governorApprovalStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAnimalConditionCheckin = defineCreateObjectAction({
  objectType: objAnimalConditionLog,
  apiName: "record-animal-condition-checkin",
  displayName: "Record Animal Condition Check-In",
  description: "Logs the condition of a draft animal before or after a trip. Welfare disposition is deferred to the operator.",
  status: "active",
  parameterConfiguration: {
    conditionLogId: reqStr(),
    animalId: reqStr(),
    conditionScore: reqInt(),
    checkInTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogHarnessMaintenance = defineCreateObjectAction({
  objectType: objHarnessMaintenanceRecord,
  apiName: "log-harness-maintenance",
  displayName: "Log Harness Maintenance",
  description: "Records an inspection or repair event for vehicle harness equipment.",
  status: "active",
  parameterConfiguration: {
    maintenanceId: reqStr(),
    harnessType: reqStr(),
    lastInspectionDate: reqTs(),
    repairCostYen: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitGovernorGateEvent = defineCreateObjectAction({
  objectType: objGovernorGateEvent,
  apiName: "emit-governor-gate-event",
  displayName: "Emit Governor Gate Event",
  description: "Appends an audit-ledger event recording a governor-gated decision (approval, rejection, or advisory) for traceability.",
  status: "active",
  parameterConfiguration: {
    gateEventId: reqStr(),
    eventType: reqStr(),
    actorId: reqStr(),
    governorDecision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateDriverAvailability = defineCreateObjectAction({
  objectType: objDriverRosterEntry,
  apiName: "update-driver-availability",
  displayName: "Update Driver Availability",
  description: "Updates the availability status of a driver roster entry (available, on-trip, or off-duty).",
  status: "active",
  parameterConfiguration: {
    rosterEntryId: reqStr(),
    driverName: reqStr(),
    certificationLevel: reqStr(),
    availabilityStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
