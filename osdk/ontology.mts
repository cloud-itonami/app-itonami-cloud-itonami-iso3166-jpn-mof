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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-jpn-mof under ADR-2608130100 and ADR-0093.",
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

export const objProcurementQualificationRecord = defineObject({
  apiName: "ProcurementQualificationRecord",
  displayName: "Unified Qualification Record",
  pluralDisplayName: "Unified Qualification Records",
  description: "Represents a 全省庁統一資格 (Unified Qualification for Competitive Participation in All Ministries and Agencies) registration or eligibility record for an operator bidding on MOF procurem",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    qualificationGrade: str(),
    registrationDate: ts(),
    expiryDate: ts(),
    isEligible: bool(),
    issuingAuthority: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objForeignInvestmentScreeningCase = defineObject({
  apiName: "ForeignInvestmentScreeningCase",
  displayName: "FEFTA Screening Case",
  pluralDisplayName: "FEFTA Screening Cases",
  description: "Tracks a prior foreign-investment notification case under FEFTA (外国為替及び外国貿易法) when the operator is a foreign investor in a designated or core sector.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sectorCode: str(),
    notificationDate: ts(),
    approvalStatus: str(),
    reviewDeadline: ts(),
    isScreeningRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCustomsDeclarationRecord = defineObject({
  apiName: "CustomsDeclarationRecord",
  displayName: "Customs & Tariff Declaration",
  pluralDisplayName: "Customs & Tariff Declarations",
  description: "Represents a customs/tariff import declaration filed at the Customs and Tariff Bureau (財務省関税局) when delivery involves cross-border goods.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tariffCode: str(),
    declarationDate: ts(),
    dutyAmount: dbl(),
    isCleared: bool(),
    originCountryCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTenderMethodClassification = defineObject({
  apiName: "TenderMethodClassification",
  displayName: "Tender Method Classification",
  pluralDisplayName: "Tender Method Classifications",
  description: "Classifies the applicable tender method under 会計法 (Accounts Act) and 予算決算及び会計令 (Cabinet Order on Budget, Settlement of Accounts and Accounting) for a public-sector delivery contrac",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tenderMethodCode: str(),
    contractValueThreshold: dbl(),
    classificationDate: ts(),
    isApplicable: bool(),
    legalBasisArticle: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompliancePhaseRecord = defineObject({
  apiName: "CompliancePhaseRecord",
  displayName: "Compliance Phase Record",
  pluralDisplayName: "Compliance Phase Records",
  description: "Tracks the current phase of the MOF procurement compliance workflow for an operator's public-sector delivery engagement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseStartDate: ts(),
    phaseEndDate: ts(),
    isPhaseComplete: bool(),
    governorStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "Immutable audit trail entry recording compliance actions, decisions, and state transitions for public-spend transparency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    timestamp: ts(),
    actorId: str(),
    isImmutable: bool(),
    relatedEntityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkQualificationForPhase = defineLink({
  apiName: "qualificationForPhase",
  one: {
    object: objProcurementQualificationRecord,
    metadata: {
      apiName: "phaseRecords",
      displayName: "phaseRecords",
      pluralDisplayName: "phaseRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhaseRecord,
    metadata: {
      apiName: "qualificationRecord",
      displayName: "qualificationRecord",
      pluralDisplayName: "qualificationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScreeningForPhase = defineLink({
  apiName: "screeningForPhase",
  one: {
    object: objForeignInvestmentScreeningCase,
    metadata: {
      apiName: "phaseRecords",
      displayName: "phaseRecords",
      pluralDisplayName: "phaseRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhaseRecord,
    metadata: {
      apiName: "screeningCase",
      displayName: "screeningCase",
      pluralDisplayName: "screeningCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCustomsDeclarationForPhase = defineLink({
  apiName: "customsDeclarationForPhase",
  one: {
    object: objCustomsDeclarationRecord,
    metadata: {
      apiName: "phaseRecords",
      displayName: "phaseRecords",
      pluralDisplayName: "phaseRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhaseRecord,
    metadata: {
      apiName: "customsDeclaration",
      displayName: "customsDeclaration",
      pluralDisplayName: "customsDeclaration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTenderMethodForQualification = defineLink({
  apiName: "tenderMethodForQualification",
  one: {
    object: objTenderMethodClassification,
    metadata: {
      apiName: "qualificationRecords",
      displayName: "qualificationRecords",
      pluralDisplayName: "qualificationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementQualificationRecord,
    metadata: {
      apiName: "tenderMethodClassification",
      displayName: "tenderMethodClassification",
      pluralDisplayName: "tenderMethodClassification",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryForScreening = defineLink({
  apiName: "auditEntryForScreening",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "screeningCases",
      displayName: "screeningCases",
      pluralDisplayName: "screeningCases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objForeignInvestmentScreeningCase,
    metadata: {
      apiName: "auditEntry",
      displayName: "auditEntry",
      pluralDisplayName: "auditEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyQualificationEligibility = defineCreateObjectAction({
  objectType: objProcurementQualificationRecord,
  apiName: "verify-qualification-eligibility",
  displayName: "Verify Qualification Eligibility",
  description: "Validates whether an operator's unified qualification is current and eligible for bidding on MOF procurement contracts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    qualificationGrade: reqStr(),
    registrationDate: reqTs(),
    expiryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateFeftaScreening = defineCreateObjectAction({
  objectType: objForeignInvestmentScreeningCase,
  apiName: "initiate-fefta-screening",
  displayName: "Initiate FEFTA Screening",
  description: "Opens a new FEFTA prior foreign-investment notification case when the operator is a foreign investor in a designated sector.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sectorCode: reqStr(),
    notificationDate: reqTs(),
    approvalStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileCustomsDeclaration = defineCreateObjectAction({
  objectType: objCustomsDeclarationRecord,
  apiName: "file-customs-declaration",
  displayName: "File Customs Declaration",
  description: "Submits a customs/tariff import declaration to the Customs and Tariff Bureau for cross-border goods delivery.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tariffCode: reqStr(),
    declarationDate: reqTs(),
    dutyAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClassifyTenderMethod = defineCreateObjectAction({
  objectType: objTenderMethodClassification,
  apiName: "classify-tender-method",
  displayName: "Classify Tender Method",
  description: "Determines the applicable tender method under the Accounts Act and Cabinet Order based on contract value and type.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tenderMethodCode: reqStr(),
    contractValueThreshold: reqDbl(),
    classificationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCompliancePhase = defineCreateObjectAction({
  objectType: objCompliancePhaseRecord,
  apiName: "advance-compliance-phase",
  displayName: "Advance Compliance Phase",
  description: "Transitions the compliance workflow to the next phase after current phase completion is verified.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseStartDate: reqTs(),
    phaseEndDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Records an immutable audit trail entry for a compliance action or state transition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    timestamp: reqTs(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
