export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-jpn-mof" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mofprocurementcompliancegovernor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166JpnMof" as const;
export const ONTOLOGY_DISPLAY_NAME = "MOF Procurement Compliance Governor" as const;
export const ONTOLOGY_SUMMARY = "Ontology for navigating MOF procurement qualification, FEFTA foreign-investment screening, and customs/tariff compliance for public-sector delivery contracts in Japan." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mof-procurement-compliance-governor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementQualificationRecord": "entityId",
  "ForeignInvestmentScreeningCase": "entityId",
  "CustomsDeclarationRecord": "entityId",
  "TenderMethodClassification": "entityId",
  "CompliancePhaseRecord": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-qualification-eligibility": {
    "objectType": "ProcurementQualificationRecord",
    "primaryKey": "entityId"
  },
  "initiate-fefta-screening": {
    "objectType": "ForeignInvestmentScreeningCase",
    "primaryKey": "entityId"
  },
  "file-customs-declaration": {
    "objectType": "CustomsDeclarationRecord",
    "primaryKey": "entityId"
  },
  "classify-tender-method": {
    "objectType": "TenderMethodClassification",
    "primaryKey": "entityId"
  },
  "advance-compliance-phase": {
    "objectType": "CompliancePhaseRecord",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
