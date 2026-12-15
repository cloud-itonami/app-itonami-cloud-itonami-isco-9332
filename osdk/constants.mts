export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-9332" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-933-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.animaldrawnvehicledispatchlogistics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco9332" as const;
export const ONTOLOGY_DISPLAY_NAME = "Animal-drawn Vehicle Dispatch & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 9332: dispatch-logistics coordination of animal-drawn vehicle trips, driver rosters, route assignments, and harness maintenance under a governor-gated actor that never finalizes n" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/animal-drawn-vehicle-dispatch-logistics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TripRecord": "tripId",
  "DriverRosterEntry": "rosterEntryId",
  "RouteAssignment": "assignmentId",
  "HarnessMaintenanceRecord": "maintenanceId",
  "AnimalConditionLog": "conditionLogId",
  "GovernorGateEvent": "gateEventId"
} as const;
export const ACTION_BINDINGS = {
  "dispatch-trip": {
    "objectType": "TripRecord",
    "primaryKey": "tripId"
  },
  "propose-route-assignment": {
    "objectType": "RouteAssignment",
    "primaryKey": "assignmentId"
  },
  "record-animal-condition-checkin": {
    "objectType": "AnimalConditionLog",
    "primaryKey": "conditionLogId"
  },
  "log-harness-maintenance": {
    "objectType": "HarnessMaintenanceRecord",
    "primaryKey": "maintenanceId"
  },
  "emit-governor-gate-event": {
    "objectType": "GovernorGateEvent",
    "primaryKey": "gateEventId"
  },
  "update-driver-availability": {
    "objectType": "DriverRosterEntry",
    "primaryKey": "rosterEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
