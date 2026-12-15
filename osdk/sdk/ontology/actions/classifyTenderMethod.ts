import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace classifyTenderMethod {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    classificationDate: {
      displayName: 'ClassificationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    contractValueThreshold: {
      displayName: 'ContractValueThreshold';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isApplicable: {
      displayName: 'IsApplicable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    legalBasisArticle: {
      displayName: 'LegalBasisArticle';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tenderMethodCode: {
      displayName: 'TenderMethodCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Determines the applicable tender method under the Accounts Act and Cabinet Order based on contract value and type.
   */
  export interface Params {
    readonly classificationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly contractValueThreshold: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApplicable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly legalBasisArticle?: ActionParam.PrimitiveType<'string'> | null;

    readonly tenderMethodCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Determines the applicable tender method under the Accounts Act and Cabinet Order based on contract value and type.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: classifyTenderMethod.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<classifyTenderMethod.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Determines the applicable tender method under the Accounts Act and Cabinet Order based on contract value and type.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} classificationDate
 * @param {ActionParam.PrimitiveType<"double">} contractValueThreshold
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApplicable]
 * @param {ActionParam.PrimitiveType<"string">} [legalBasisArticle]
 * @param {ActionParam.PrimitiveType<"string">} tenderMethodCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface classifyTenderMethod extends ActionDefinition<classifyTenderMethod.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'classifyTenderMethod';
    description: 'Determines the applicable tender method under the Accounts Act and Cabinet Order based on contract value and type.';
    displayName: 'Classify Tender Method';
    modifiedEntities: {
      TenderMethodClassification: {
        created: true;
        modified: false;
      };
    };
    parameters: classifyTenderMethod.ParamsDefinition;
    rid: 'ri.action.classify-tender-method';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'classify-tender-method';

    signatures: classifyTenderMethod.Signatures;
  };
  apiName: 'classifyTenderMethod';
  type: 'action';
  unsanitizedApiName: 'classify-tender-method';
  osdkMetadata: typeof $osdkMetadata;
}

export const classifyTenderMethod: classifyTenderMethod = {
  apiName: 'classifyTenderMethod',
  type: 'action',
  unsanitizedApiName: 'classify-tender-method',
  osdkMetadata: $osdkMetadata,
};
