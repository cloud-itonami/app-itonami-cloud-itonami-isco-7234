export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7234" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-723-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.bicyclerepairworkshopcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7234" as const;
export const ONTOLOGY_DISPLAY_NAME = "Bicycle Repair Workshop Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 7234 (Bicycle and Related Repairers): models workshop scheduling, crew-task assignment, supply-chain coordination, and governor-gated decision records for a forkable OSS bicycle-r" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/bicycle-repair-workshop-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RepairWorkshop": "entityId",
  "RepairCrewMember": "entityId",
  "RepairTask": "entityId",
  "SupplyOrder": "entityId",
  "GovernorDecisionRecord": "entityId",
  "CoordinationAdvisor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "schedule-repair-task": {
    "objectType": "RepairTask",
    "primaryKey": "entityId"
  },
  "assign-crew-to-task": {
    "objectType": "RepairTask",
    "primaryKey": "entityId"
  },
  "submit-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecisionRecord",
    "primaryKey": "entityId"
  },
  "escalate-for-approval": {
    "objectType": "GovernorDecisionRecord",
    "primaryKey": "entityId"
  },
  "update-crew-certification": {
    "objectType": "RepairCrewMember",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
