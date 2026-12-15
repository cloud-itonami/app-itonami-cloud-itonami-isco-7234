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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7234 under ADR-2608130100 and ADR-0093.",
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

export const objRepairWorkshop = defineObject({
  apiName: "RepairWorkshop",
  displayName: "Repair Workshop",
  pluralDisplayName: "Repair Workshops",
  description: "A physical bicycle-repair workshop facility that hosts scheduling, crew operations, and supply coordination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workshopName: str(),
    locationCode: str(),
    capacityBikesPerDay: int(),
    isActive: bool(),
    lastInspection: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepairCrewMember = defineObject({
  apiName: "RepairCrewMember",
  displayName: "Repair Crew Member",
  pluralDisplayName: "Repair Crew Members",
  description: "An individual worker assigned to a bicycle repair workshop, tracked under the governor-gated actor model.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    skillLevel: str(),
    certificationExpiry: ts(),
    activeDuties: bool(),
    hourlyRate: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepairTask = defineObject({
  apiName: "RepairTask",
  displayName: "Repair Task",
  pluralDisplayName: "Repair Tasks",
  description: "A discrete bicycle repair job scheduled within a workshop, linked to crew assignments and supply requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskDescription: str(),
    estimatedDurationMinutes: int(),
    priorityLevel: str(),
    status: str(),
    scheduledStart: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A procurement or logistics order for bicycle repair parts and consumables coordinated through the workshop system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderReference: str(),
    itemDescription: str(),
    quantity: int(),
    unitCost: dbl(),
    expectedDelivery: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecisionRecord = defineObject({
  apiName: "GovernorDecisionRecord",
  displayName: "Governor Decision Record",
  pluralDisplayName: "Governor Decision Records",
  description: "An immutable audit-ledger entry produced by the BikeCoordGovernor when a scheduling or logistics decision is approved, escalated, or held.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    governorRationale: str(),
    isHardHold: bool(),
    decisionTimestamp: ts(),
    approvalRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoordinationAdvisor = defineObject({
  apiName: "CoordinationAdvisor",
  displayName: "Coordination Advisor",
  pluralDisplayName: "Coordination Advisors",
  description: "The Bicycle Repair Coordination Advisor entity that produces recommendations during the :advise phase of the actor pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    advisorVersion: str(),
    recommendationSummary: str(),
    confidenceScore: dbl(),
    lastRun: ts(),
    isEscalationTriggered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWorkshopCrewAssignment = defineLink({
  apiName: "workshopCrewAssignment",
  one: {
    object: objRepairWorkshop,
    metadata: {
      apiName: "crewMembers",
      displayName: "crewMembers",
      pluralDisplayName: "crewMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepairCrewMember,
    metadata: {
      apiName: "workshop",
      displayName: "workshop",
      pluralDisplayName: "workshop",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkshopTaskSchedule = defineLink({
  apiName: "workshopTaskSchedule",
  one: {
    object: objRepairWorkshop,
    metadata: {
      apiName: "scheduledTasks",
      displayName: "scheduledTasks",
      pluralDisplayName: "scheduledTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepairTask,
    metadata: {
      apiName: "workshop",
      displayName: "workshop",
      pluralDisplayName: "workshop",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaskSupplyDependency = defineLink({
  apiName: "taskSupplyDependency",
  one: {
    object: objRepairTask,
    metadata: {
      apiName: "requiredSupplies",
      displayName: "requiredSupplies",
      pluralDisplayName: "requiredSupplies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "task",
      displayName: "task",
      pluralDisplayName: "task",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionAudit = defineLink({
  apiName: "governorDecisionAudit",
  one: {
    object: objGovernorDecisionRecord,
    metadata: {
      apiName: "governedTasks",
      displayName: "governedTasks",
      pluralDisplayName: "governedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepairTask,
    metadata: {
      apiName: "decisionRecord",
      displayName: "decisionRecord",
      pluralDisplayName: "decisionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdvisorRecommendationLink = defineLink({
  apiName: "advisorRecommendationLink",
  one: {
    object: objCoordinationAdvisor,
    metadata: {
      apiName: "recommendations",
      displayName: "recommendations",
      pluralDisplayName: "recommendations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecisionRecord,
    metadata: {
      apiName: "advisorRecord",
      displayName: "advisorRecord",
      pluralDisplayName: "advisorRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionScheduleRepairTask = defineCreateObjectAction({
  objectType: objRepairTask,
  apiName: "schedule-repair-task",
  displayName: "Schedule Repair Task",
  description: "Creates or updates a repair task within a workshop schedule, setting priority, duration, and start time.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    estimatedDurationMinutes: reqInt(),
    priorityLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignCrewToTask = defineCreateObjectAction({
  objectType: objRepairTask,
  apiName: "assign-crew-to-task",
  displayName: "Assign Crew to Task",
  description: "Links a repair crew member to a specific repair task for execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    estimatedDurationMinutes: reqInt(),
    priorityLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "submit-supply-order",
  displayName: "Submit Supply Order",
  description: "Creates a new supply order for bicycle repair parts or consumables needed by workshop operations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderReference: reqStr(),
    itemDescription: reqStr(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecisionRecord,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Appends an immutable audit-ledger entry capturing the governor's decision outcome for a scheduling cycle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    governorRationale: reqStr(),
    isHardHold: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateForApproval = defineCreateObjectAction({
  objectType: objGovernorDecisionRecord,
  apiName: "escalate-for-approval",
  displayName: "Escalate for Approval",
  description: "Flags a governor decision record as requiring human-in-the-loop approval before commit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    governorRationale: reqStr(),
    isHardHold: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateCrewCertification = defineCreateObjectAction({
  objectType: objRepairCrewMember,
  apiName: "update-crew-certification",
  displayName: "Update Crew Certification",
  description: "Updates the certification expiry date and skill level for a repair crew member.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crewName: reqStr(),
    skillLevel: reqStr(),
    certificationExpiry: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
