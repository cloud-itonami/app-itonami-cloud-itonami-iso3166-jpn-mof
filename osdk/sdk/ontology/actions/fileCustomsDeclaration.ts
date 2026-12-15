import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileCustomsDeclaration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    declarationDate: {
      displayName: 'DeclarationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dutyAmount: {
      displayName: 'DutyAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isCleared: {
      displayName: 'IsCleared';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    originCountryCode: {
      displayName: 'OriginCountryCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tariffCode: {
      displayName: 'TariffCode';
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
   * Submits a customs/tariff import declaration to the Customs and Tariff Bureau for cross-border goods delivery.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly declarationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly dutyAmount: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCleared?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly originCountryCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly tariffCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a customs/tariff import declaration to the Customs and Tariff Bureau for cross-border goods delivery.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileCustomsDeclaration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileCustomsDeclaration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a customs/tariff import declaration to the Customs and Tariff Bureau for cross-border goods delivery.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} declarationDate
 * @param {ActionParam.PrimitiveType<"double">} dutyAmount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCleared]
 * @param {ActionParam.PrimitiveType<"string">} [originCountryCode]
 * @param {ActionParam.PrimitiveType<"string">} tariffCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileCustomsDeclaration extends ActionDefinition<fileCustomsDeclaration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileCustomsDeclaration';
    description: 'Submits a customs/tariff import declaration to the Customs and Tariff Bureau for cross-border goods delivery.';
    displayName: 'File Customs Declaration';
    modifiedEntities: {
      CustomsDeclarationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: fileCustomsDeclaration.ParamsDefinition;
    rid: 'ri.action.file-customs-declaration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-customs-declaration';

    signatures: fileCustomsDeclaration.Signatures;
  };
  apiName: 'fileCustomsDeclaration';
  type: 'action';
  unsanitizedApiName: 'file-customs-declaration';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileCustomsDeclaration: fileCustomsDeclaration = {
  apiName: 'fileCustomsDeclaration',
  type: 'action',
  unsanitizedApiName: 'file-customs-declaration',
  osdkMetadata: $osdkMetadata,
};
