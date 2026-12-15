import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revokeIdentityClaim {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    claimPayload: {
      displayName: 'ClaimPayload';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    claimType: {
      displayName: 'ClaimType';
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
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    issuerDid: {
      displayName: 'IssuerDid';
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
   * Revokes an active identity claim, marking it as no longer valid for verification.
   */
  export interface Params {
    readonly claimPayload: ActionParam.PrimitiveType<'string'>;

    readonly claimType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly issuerDid: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Revokes an active identity claim, marking it as no longer valid for verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeIdentityClaim.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeIdentityClaim.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Revokes an active identity claim, marking it as no longer valid for verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} claimPayload
 * @param {ActionParam.PrimitiveType<"string">} claimType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedAt]
 * @param {ActionParam.PrimitiveType<"string">} issuerDid
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revokeIdentityClaim extends ActionDefinition<revokeIdentityClaim.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeIdentityClaim';
    description: 'Revokes an active identity claim, marking it as no longer valid for verification.';
    displayName: 'Revoke Identity Claim';
    modifiedEntities: {
      IdentityClaim: {
        created: true;
        modified: false;
      };
    };
    parameters: revokeIdentityClaim.ParamsDefinition;
    rid: 'ri.action.revoke-identity-claim';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-identity-claim';

    signatures: revokeIdentityClaim.Signatures;
  };
  apiName: 'revokeIdentityClaim';
  type: 'action';
  unsanitizedApiName: 'revoke-identity-claim';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeIdentityClaim: revokeIdentityClaim = {
  apiName: 'revokeIdentityClaim',
  type: 'action',
  unsanitizedApiName: 'revoke-identity-claim',
  osdkMetadata: $osdkMetadata,
};
