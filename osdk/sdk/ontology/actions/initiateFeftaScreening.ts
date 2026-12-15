import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateFeftaScreening {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalStatus: {
      displayName: 'ApprovalStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isScreeningRequired: {
      displayName: 'IsScreeningRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    notificationDate: {
      displayName: 'NotificationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reviewDeadline: {
      displayName: 'ReviewDeadline';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sectorCode: {
      displayName: 'SectorCode';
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
   * Opens a new FEFTA prior foreign-investment notification case when the operator is a foreign investor in a designated sector.
   */
  export interface Params {
    readonly approvalStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isScreeningRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly notificationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly reviewDeadline?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sectorCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Opens a new FEFTA prior foreign-investment notification case when the operator is a foreign investor in a designated sector.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateFeftaScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateFeftaScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Opens a new FEFTA prior foreign-investment notification case when the operator is a foreign investor in a designated sector.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} approvalStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isScreeningRequired]
 * @param {ActionParam.PrimitiveType<"timestamp">} notificationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [reviewDeadline]
 * @param {ActionParam.PrimitiveType<"string">} sectorCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateFeftaScreening extends ActionDefinition<initiateFeftaScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateFeftaScreening';
    description: 'Opens a new FEFTA prior foreign-investment notification case when the operator is a foreign investor in a designated sector.';
    displayName: 'Initiate FEFTA Screening';
    modifiedEntities: {
      ForeignInvestmentScreeningCase: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateFeftaScreening.ParamsDefinition;
    rid: 'ri.action.initiate-fefta-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-fefta-screening';

    signatures: initiateFeftaScreening.Signatures;
  };
  apiName: 'initiateFeftaScreening';
  type: 'action';
  unsanitizedApiName: 'initiate-fefta-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateFeftaScreening: initiateFeftaScreening = {
  apiName: 'initiateFeftaScreening',
  type: 'action',
  unsanitizedApiName: 'initiate-fefta-screening',
  osdkMetadata: $osdkMetadata,
};
