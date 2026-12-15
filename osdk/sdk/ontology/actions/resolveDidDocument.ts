import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace resolveDidDocument {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    didSubject: {
      displayName: 'DidSubject';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    resolvedAt: {
      displayName: 'ResolvedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    serviceEndpointCount: {
      displayName: 'ServiceEndpointCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    verificationMethodCount: {
      displayName: 'VerificationMethodCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Triggers resolution of a DID Web document from its well-known endpoint and updates the resolvedAt timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly didSubject: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly resolvedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly serviceEndpointCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationMethodCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers resolution of a DID Web document from its well-known endpoint and updates the resolvedAt timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: resolveDidDocument.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<resolveDidDocument.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers resolution of a DID Web document from its well-known endpoint and updates the resolvedAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} didSubject
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [resolvedAt]
 * @param {ActionParam.PrimitiveType<"integer">} serviceEndpointCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} verificationMethodCount
 */
export interface resolveDidDocument extends ActionDefinition<resolveDidDocument.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'resolveDidDocument';
    description: 'Triggers resolution of a DID Web document from its well-known endpoint and updates the resolvedAt timestamp.';
    displayName: 'Resolve DID Document';
    modifiedEntities: {
      DidWebDocument: {
        created: true;
        modified: false;
      };
    };
    parameters: resolveDidDocument.ParamsDefinition;
    rid: 'ri.action.resolve-did-document';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'resolve-did-document';

    signatures: resolveDidDocument.Signatures;
  };
  apiName: 'resolveDidDocument';
  type: 'action';
  unsanitizedApiName: 'resolve-did-document';
  osdkMetadata: typeof $osdkMetadata;
}

export const resolveDidDocument: resolveDidDocument = {
  apiName: 'resolveDidDocument',
  type: 'action',
  unsanitizedApiName: 'resolve-did-document',
  osdkMetadata: $osdkMetadata,
};
