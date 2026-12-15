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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3119 under ADR-2608130100 and ADR-0093.",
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

export const objTestProtocol = defineObject({
  apiName: "TestProtocol",
  displayName: "Test Protocol",
  pluralDisplayName: "Test Protocols",
  description: "A routine or novel test protocol proposed by the lab advisor for execution by lab automation.",
  primaryKeyPropertyApiName: "protocolId",
  titlePropertyApiName: "protocolId",
  implementsInterfaces: interfaceMapping,
  properties: {
    protocolId: str(),
    protocolName: str(),
    methodology: str(),
    proposedBy: str(),
    governorApprovalStatus: str(),
    isNovel: bool(),
    resultId: str(),
    actorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSampleRecord = defineObject({
  apiName: "SampleRecord",
  displayName: "Sample Record",
  pluralDisplayName: "Sample Records",
  description: "A physical sample tracked through the lab workflow from receipt to analysis and disposal.",
  primaryKeyPropertyApiName: "sampleId",
  titlePropertyApiName: "sampleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sampleId: str(),
    sampleType: str(),
    sourceFacility: str(),
    verificationStatus: str(),
    chainOfCustody: str(),
    collectedAt: ts(),
    isOutOfSpec: bool(),
    protocolId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentCalibration = defineObject({
  apiName: "EquipmentCalibration",
  displayName: "Equipment Calibration",
  pluralDisplayName: "Equipment Calibrations",
  description: "A calibration event or schedule for lab instrumentation used in physical and engineering testing.",
  primaryKeyPropertyApiName: "calibrationId",
  titlePropertyApiName: "calibrationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    calibrationId: str(),
    equipmentId: str(),
    calibrationStandard: str(),
    toleranceRange: dbl(),
    lastCalibratedAt: ts(),
    nextDueAt: ts(),
    isCalibrationValid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResultLog = defineObject({
  apiName: "ResultLog",
  displayName: "Result Log",
  pluralDisplayName: "Result Logs",
  description: "A logged analytical result from a test protocol execution, linked to sample and equipment data.",
  primaryKeyPropertyApiName: "resultId",
  titlePropertyApiName: "resultId",
  implementsInterfaces: interfaceMapping,
  properties: {
    resultId: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    specificationRange: str(),
    isWithinSpec: bool(),
    loggedAt: ts(),
    escalationRequired: bool(),
    calibrationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLabAdvisorActor = defineObject({
  apiName: "LabAdvisorActor",
  displayName: "Lab Advisor Actor",
  pluralDisplayName: "Lab Advisor Actors",
  description: "The autonomous lab advisor entity that proposes test protocols, sample analyses, and calibration schedules.",
  primaryKeyPropertyApiName: "actorId",
  titlePropertyApiName: "actorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorId: str(),
    actorRole: str(),
    governorGateStatus: str(),
    proposalCount: int(),
    lastActiveAt: ts(),
    isEscalationActive: bool(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEngineeringGovernor = defineObject({
  apiName: "EngineeringGovernor",
  displayName: "Engineering Technician Governor",
  pluralDisplayName: "Engineering Technician Governors",
  description: "The independent governor entity that enforces analytical integrity and gates actor proposals.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governanceLevel: str(),
    integrityChecksPassed: int(),
    integrityChecksFailed: int(),
    lastReviewAt: ts(),
    isGovernorActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProtocolExecutedOnSample = defineLink({
  apiName: "protocolExecutedOnSample",
  one: {
    object: objTestProtocol,
    metadata: {
      apiName: "sampleRecords",
      displayName: "sampleRecords",
      pluralDisplayName: "sampleRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSampleRecord,
    metadata: {
      apiName: "testProtocols",
      displayName: "testProtocols",
      pluralDisplayName: "testProtocols",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "protocolId",
});

export const linkResultLinkedToProtocol = defineLink({
  apiName: "resultLinkedToProtocol",
  one: {
    object: objResultLog,
    metadata: {
      apiName: "testProtocols",
      displayName: "testProtocols",
      pluralDisplayName: "testProtocols",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTestProtocol,
    metadata: {
      apiName: "resultLogs",
      displayName: "resultLogs",
      pluralDisplayName: "resultLogs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "resultId",
});

export const linkCalibrationForEquipment = defineLink({
  apiName: "calibrationForEquipment",
  one: {
    object: objEquipmentCalibration,
    metadata: {
      apiName: "resultLogs",
      displayName: "resultLogs",
      pluralDisplayName: "resultLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResultLog,
    metadata: {
      apiName: "equipmentCalibrations",
      displayName: "equipmentCalibrations",
      pluralDisplayName: "equipmentCalibrations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "calibrationId",
});

export const linkAdvisorProposedProtocol = defineLink({
  apiName: "advisorProposedProtocol",
  one: {
    object: objLabAdvisorActor,
    metadata: {
      apiName: "testProtocols",
      displayName: "testProtocols",
      pluralDisplayName: "testProtocols",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTestProtocol,
    metadata: {
      apiName: "labAdvisorActors",
      displayName: "labAdvisorActors",
      pluralDisplayName: "labAdvisorActors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkGovernorGatesAdvisor = defineLink({
  apiName: "governorGatesAdvisor",
  one: {
    object: objEngineeringGovernor,
    metadata: {
      apiName: "labAdvisorActors",
      displayName: "labAdvisorActors",
      pluralDisplayName: "labAdvisorActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLabAdvisorActor,
    metadata: {
      apiName: "engineeringGovernors",
      displayName: "engineeringGovernors",
      pluralDisplayName: "engineeringGovernors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const actionProposeTestProtocol = defineCreateObjectAction({
  objectType: objTestProtocol,
  apiName: "propose-test-protocol",
  displayName: "Propose Test Protocol",
  description: "Creates a new test protocol proposal by the lab advisor actor, subject to governor gate approval.",
  status: "active",
  parameterConfiguration: {
    protocolId: reqStr(),
    protocolName: reqStr(),
    methodology: reqStr(),
    proposedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifySampleIntegrity = defineCreateObjectAction({
  objectType: objSampleRecord,
  apiName: "verify-sample-integrity",
  displayName: "Verify Sample Integrity",
  description: "Marks a sample record as verified after chain-of-custody and physical inspection checks pass.",
  status: "active",
  parameterConfiguration: {
    sampleId: reqStr(),
    sampleType: reqStr(),
    sourceFacility: reqStr(),
    verificationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogAnalyticalResult = defineCreateObjectAction({
  objectType: objResultLog,
  apiName: "log-analytical-result",
  displayName: "Log Analytical Result",
  description: "Records a measured result from a test protocol execution with specification comparison.",
  status: "active",
  parameterConfiguration: {
    resultId: reqStr(),
    measuredValue: reqDbl(),
    unitOfMeasure: reqStr(),
    specificationRange: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateOutOfSpec = defineCreateObjectAction({
  objectType: objResultLog,
  apiName: "escalate-out-of-spec",
  displayName: "Escalate Out-of-Specification",
  description: "Flags a result log for human-in-the-loop escalation when measured values fall outside specification.",
  status: "active",
  parameterConfiguration: {
    resultId: reqStr(),
    measuredValue: reqDbl(),
    unitOfMeasure: reqStr(),
    specificationRange: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleEquipmentCalibration = defineCreateObjectAction({
  objectType: objEquipmentCalibration,
  apiName: "schedule-equipment-calibration",
  displayName: "Schedule Equipment Calibration",
  description: "Creates or updates a calibration schedule entry for lab instrumentation.",
  status: "active",
  parameterConfiguration: {
    calibrationId: reqStr(),
    equipmentId: reqStr(),
    calibrationStandard: reqStr(),
    toleranceRange: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSuspendGovernorGate = defineCreateObjectAction({
  objectType: objEngineeringGovernor,
  apiName: "suspend-governor-gate",
  displayName: "Suspend Governor Gate",
  description: "Suspends the governor's enforcement gate for maintenance or audit review.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    governanceLevel: reqStr(),
    integrityChecksPassed: reqInt(),
    integrityChecksFailed: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
