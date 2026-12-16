import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyCljkBuildHash {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactSizeBytes: {
      displayName: 'ArtifactSizeBytes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    buildHash: {
      displayName: 'BuildHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    buildTimestamp: {
      displayName: 'BuildTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceRepository: {
      displayName: 'SourceRepository';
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
   * Cryptographically verifies the build hash of a CLJK origin record against the source repository artifact.
   */
  export interface Params {
    readonly artifactSizeBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly buildHash: ActionParam.PrimitiveType<'string'>;

    readonly buildTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceRepository: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Cryptographically verifies the build hash of a CLJK origin record against the source repository artifact.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyCljkBuildHash.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyCljkBuildHash.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Cryptographically verifies the build hash of a CLJK origin record against the source repository artifact.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [artifactSizeBytes]
 * @param {ActionParam.PrimitiveType<"string">} buildHash
 * @param {ActionParam.PrimitiveType<"timestamp">} buildTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sourceRepository
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyCljkBuildHash extends ActionDefinition<verifyCljkBuildHash.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyCljkBuildHash';
    description: 'Cryptographically verifies the build hash of a CLJK origin record against the source repository artifact.';
    displayName: 'Verify CLJK Build Hash';
    modifiedEntities: {
      CljkOrigin: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyCljkBuildHash.ParamsDefinition;
    rid: 'ri.action.verify-cljk-build-hash';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-cljk-build-hash';

    signatures: verifyCljkBuildHash.Signatures;
  };
  apiName: 'verifyCljkBuildHash';
  type: 'action';
  unsanitizedApiName: 'verify-cljk-build-hash';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyCljkBuildHash: verifyCljkBuildHash = {
  apiName: 'verifyCljkBuildHash',
  type: 'action',
  unsanitizedApiName: 'verify-cljk-build-hash',
  osdkMetadata: $osdkMetadata,
};
