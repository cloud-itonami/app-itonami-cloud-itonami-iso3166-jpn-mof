import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyQualificationEligibility {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expiryDate: {
      displayName: 'ExpiryDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isEligible: {
      displayName: 'IsEligible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuingAuthority: {
      displayName: 'IssuingAuthority';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    qualificationGrade: {
      displayName: 'QualificationGrade';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Validates whether an operator's unified qualification is current and eligible for bidding on MOF procurement contracts.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuingAuthority?: ActionParam.PrimitiveType<'string'> | null;

    readonly qualificationGrade: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Validates whether an operator's unified qualification is current and eligible for bidding on MOF procurement contracts.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyQualificationEligibility.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyQualificationEligibility.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Validates whether an operator's unified qualification is current and eligible for bidding on MOF procurement contracts.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} expiryDate
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEligible]
 * @param {ActionParam.PrimitiveType<"string">} [issuingAuthority]
 * @param {ActionParam.PrimitiveType<"string">} qualificationGrade
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyQualificationEligibility extends ActionDefinition<verifyQualificationEligibility.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyQualificationEligibility';
    description: "Validates whether an operator's unified qualification is current and eligible for bidding on MOF procurement contracts.";
    displayName: 'Verify Qualification Eligibility';
    modifiedEntities: {
      ProcurementQualificationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyQualificationEligibility.ParamsDefinition;
    rid: 'ri.action.verify-qualification-eligibility';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-qualification-eligibility';

    signatures: verifyQualificationEligibility.Signatures;
  };
  apiName: 'verifyQualificationEligibility';
  type: 'action';
  unsanitizedApiName: 'verify-qualification-eligibility';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyQualificationEligibility: verifyQualificationEligibility = {
  apiName: 'verifyQualificationEligibility',
  type: 'action',
  unsanitizedApiName: 'verify-qualification-eligibility',
  osdkMetadata: $osdkMetadata,
};
