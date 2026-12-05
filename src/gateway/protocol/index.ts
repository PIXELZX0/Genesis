import AjvPkg, { type AnySchema, type ErrorObject, type ValidateFunction } from "ajv";
import type { SessionsPatchResult } from "../session-utils.types.js";
import {
  type AgentEvent,
  AgentEventSchema,
  type AgentIdentityParams,
  AgentIdentityParamsSchema,
  type AgentIdentityResult,
  AgentIdentityResultSchema,
  AgentParamsSchema,
  type MessageActionParams,
  MessageActionParamsSchema,
  type AgentSummary,
  AgentSummarySchema,
  type AgentsFileEntry,
  AgentsFileEntrySchema,
  type AgentsCreateParams,
  AgentsCreateParamsSchema,
  type AgentsCreateResult,
  AgentsCreateResultSchema,
  type AgentsUpdateParams,
  AgentsUpdateParamsSchema,
  type AgentsUpdateResult,
  AgentsUpdateResultSchema,
  type AgentsDeleteParams,
  AgentsDeleteParamsSchema,
  type AgentsDeleteResult,
  AgentsDeleteResultSchema,
  type AgentsFilesGetParams,
  AgentsFilesGetParamsSchema,
  type AgentsFilesGetResult,
  AgentsFilesGetResultSchema,
  type AgentsFilesListParams,
  AgentsFilesListParamsSchema,
  type AgentsFilesListResult,
  AgentsFilesListResultSchema,
  type AgentsFilesSetParams,
  AgentsFilesSetParamsSchema,
  type AgentsFilesSetResult,
  AgentsFilesSetResultSchema,
  type AgentsMemoryGraphParams,
  AgentsMemoryGraphParamsSchema,
  type ContactMessengerId,
  type ContactEntry,
  ContactEntrySchema,
  ContactMessengerIdSchema,
  type ContactsListParams,
  ContactsListParamsSchema,
  type ContactsListResult,
  ContactsListResultSchema,
  type ContactsSaveParams,
  ContactsSaveParamsSchema,
  type ContactsSaveResult,
  ContactsSaveResultSchema,
  type ContactsDeleteParams,
  ContactsDeleteParamsSchema,
  type ContactsDeleteResult,
  ContactsDeleteResultSchema,
  type AgentsListParams,
  AgentsListParamsSchema,
  type AgentsListResult,
  AgentsListResultSchema,
  type FilesEntry,
  FilesEntrySchema,
  type FilesListParams,
  FilesListParamsSchema,
  type FilesListResult,
  FilesListResultSchema,
  type FilesReadParams,
  FilesReadParamsSchema,
  type FilesReadResult,
  FilesReadResultSchema,
  type FilesWriteParams,
  FilesWriteParamsSchema,
  type FilesWriteResult,
  FilesWriteResultSchema,
  type FilesDeleteParams,
  FilesDeleteParamsSchema,
  type FilesRenameParams,
  FilesRenameParamsSchema,
  type FilesMkdirParams,
  FilesMkdirParamsSchema,
  type FilesOkResult,
  FilesOkResultSchema,
  type AgentWaitParams,
  AgentWaitParamsSchema,
  type ChannelsStartParams,
  ChannelsStartParamsSchema,
  type ChannelsRestartParams,
  ChannelsRestartParamsSchema,
  type ChannelsLogoutParams,
  ChannelsLogoutParamsSchema,
  type ChannelsDeleteParams,
  ChannelsDeleteParamsSchema,
  type CanvasDocumentCreateParams,
  CanvasDocumentCreateParamsSchema,
  type CanvasDocumentUpdateParams,
  CanvasDocumentUpdateParamsSchema,
  type CanvasDocumentCreateResult,
  CanvasDocumentCreateResultSchema,
  type CanvasDocumentListParams,
  CanvasDocumentListParamsSchema,
  type CanvasDocumentListResult,
  CanvasDocumentListResultSchema,
  type TalkConfigParams,
  TalkConfigParamsSchema,
  type TalkConfigResult,
  TalkConfigResultSchema,
  type TalkRealtimeSessionParams,
  TalkRealtimeSessionParamsSchema,
  type TalkRealtimeSessionResult,
  TalkRealtimeSessionResultSchema,
  type TalkSpeakParams,
  TalkSpeakParamsSchema,
  type TalkSpeakResult,
  TalkSpeakResultSchema,
  type ChannelsStatusParams,
  ChannelsStatusParamsSchema,
  type ChannelsStatusResult,
  ChannelsStatusResultSchema,
  type CommandEntry,
  type CommandsListParams,
  CommandsListParamsSchema,
  type CommandsListResult,
  CommandsListResultSchema,
  type ChatAbortParams,
  ChatAbortParamsSchema,
  type ChatEvent,
  ChatEventSchema,
  ChatHistoryParamsSchema,
  type ChatInjectParams,
  ChatInjectParamsSchema,
  ChatSendParamsSchema,
  type ConfigApplyParams,
  ConfigApplyParamsSchema,
  type ConfigGetParams,
  ConfigGetParamsSchema,
  type ConfigPatchParams,
  ConfigPatchParamsSchema,
  type ConfigSchemaLookupParams,
  ConfigSchemaLookupParamsSchema,
  type ConfigSchemaLookupResult,
  ConfigSchemaLookupResultSchema,
  type ConfigBackupRestoreParams,
  ConfigBackupRestoreParamsSchema,
  type ConfigBackupsParams,
  ConfigBackupsParamsSchema,
  type ConfigSchemaParams,
  ConfigSchemaParamsSchema,
  type ConfigSchemaResponse,
  ConfigSchemaResponseSchema,
  type ConfigSetParams,
  ConfigSetParamsSchema,
  type ConnectParams,
  ConnectParamsSchema,
  type CronAddParams,
  CronAddParamsSchema,
  type CronJob,
  CronJobSchema,
  type CronListParams,
  CronListParamsSchema,
  type CronRemoveParams,
  CronRemoveParamsSchema,
  type CronRunLogEntry,
  type CronRunParams,
  CronRunParamsSchema,
  type CronRunsParams,
  CronRunsParamsSchema,
  type CronStatusParams,
  CronStatusParamsSchema,
  type CronUpdateParams,
  CronUpdateParamsSchema,
  type DevicePairApproveParams,
  DevicePairApproveParamsSchema,
  type DevicePairListParams,
  DevicePairListParamsSchema,
  type DevicePairRemoveParams,
  DevicePairRemoveParamsSchema,
  type DevicePairRejectParams,
  DevicePairRejectParamsSchema,
  type DeviceTokenRevokeParams,
  DeviceTokenRevokeParamsSchema,
  type DeviceTokenRotateParams,
  DeviceTokenRotateParamsSchema,
  type ExecApprovalsGetParams,
  ExecApprovalsGetParamsSchema,
  type ExecApprovalsNodeGetParams,
  ExecApprovalsNodeGetParamsSchema,
  type ExecApprovalsNodeSetParams,
  ExecApprovalsNodeSetParamsSchema,
  type ExecApprovalsSetParams,
  ExecApprovalsSetParamsSchema,
  type ExecApprovalsSnapshot,
  type ExecApprovalGetParams,
  ExecApprovalGetParamsSchema,
  type ExecApprovalRequestParams,
  ExecApprovalRequestParamsSchema,
  type ExecApprovalResolveParams,
  ExecApprovalResolveParamsSchema,
  type PluginApprovalRequestParams,
  PluginApprovalRequestParamsSchema,
  type PluginApprovalResolveParams,
  PluginApprovalResolveParamsSchema,
  type SecretRequestParams,
  SecretRequestParamsSchema,
  type SecretResolveParams,
  SecretResolveParamsSchema,
  type SecretWaitRequestParams,
  SecretWaitRequestParamsSchema,
  type PluginsDetailParams,
  PluginsDetailParamsSchema,
  type PluginsDetailResult,
  PluginsDetailResultSchema,
  type PluginsInstallParams,
  PluginsInstallParamsSchema,
  type PluginsInstallResult,
  PluginsInstallResultSchema,
  type PluginsSearchParams,
  PluginsSearchParamsSchema,
  type PluginsSearchResult,
  PluginsSearchResultSchema,
  type PluginsStatusParams,
  PluginsStatusParamsSchema,
  type PluginsStatusResult,
  PluginsStatusResultSchema,
  type PluginsUninstallParams,
  PluginsUninstallParamsSchema,
  type PluginsUninstallResult,
  PluginsUninstallResultSchema,
  type PluginsUpdateParams,
  PluginsUpdateParamsSchema,
  type PluginsUpdateResult,
  PluginsUpdateResultSchema,
  ErrorCodes,
  type ErrorShape,
  ErrorShapeSchema,
  type EventFrame,
  EventFrameSchema,
  errorShape,
  type GatewayFrame,
  GatewayFrameSchema,
  type HelloOk,
  HelloOkSchema,
  type LogsTailParams,
  LogsTailParamsSchema,
  type LogsTailResult,
  LogsTailResultSchema,
  type ModelsListParams,
  ModelsListParamsSchema,
  type NodeDescribeParams,
  NodeDescribeParamsSchema,
  type NodeEventParams,
  NodeEventParamsSchema,
  type NodePendingDrainParams,
  NodePendingDrainParamsSchema,
  type NodePendingDrainResult,
  NodePendingDrainResultSchema,
  type NodePendingEnqueueParams,
  NodePendingEnqueueParamsSchema,
  type NodePendingEnqueueResult,
  NodePendingEnqueueResultSchema,
  type NodeInvokeParams,
  NodeInvokeParamsSchema,
  type NodeInvokeResultParams,
  NodeInvokeResultParamsSchema,
  type NodeListParams,
  NodeListParamsSchema,
  type NodePendingAckParams,
  NodePendingAckParamsSchema,
  type NodePairApproveParams,
  NodePairApproveParamsSchema,
  type NodePairListParams,
  NodePairListParamsSchema,
  type NodePairRejectParams,
  NodePairRejectParamsSchema,
  type NodePairRequestParams,
  NodePairRequestParamsSchema,
  type NodePairVerifyParams,
  NodePairVerifyParamsSchema,
  type NodeRenameParams,
  NodeRenameParamsSchema,
  type PollParams,
  PollParamsSchema,
  PROTOCOL_VERSION,
  type PushTestParams,
  PushTestParamsSchema,
  PushTestResultSchema,
  type PresenceEntry,
  PresenceEntrySchema,
  ProtocolSchemas,
  type RequestFrame,
  RequestFrameSchema,
  type ResponseFrame,
  ResponseFrameSchema,
  SendParamsSchema,
  type SecretsResolveParams,
  type SecretsResolveResult,
  SecretsResolveParamsSchema,
  SecretsResolveResultSchema,
  type SessionsAbortParams,
  SessionsAbortParamsSchema,
  type SessionsCompactParams,
  SessionsCompactParamsSchema,
  type SessionsCompactionBranchParams,
  SessionsCompactionBranchParamsSchema,
  type SessionsCompactionGetParams,
  SessionsCompactionGetParamsSchema,
  type SessionsCompactionListParams,
  SessionsCompactionListParamsSchema,
  type SessionsCompactionRestoreParams,
  SessionsCompactionRestoreParamsSchema,
  type SessionsCreateParams,
  SessionsCreateParamsSchema,
  type SessionsDeleteParams,
  SessionsDeleteParamsSchema,
  type SessionsListParams,
  SessionsListParamsSchema,
  type SessionsMessagesSubscribeParams,
  SessionsMessagesSubscribeParamsSchema,
  type SessionsMessagesUnsubscribeParams,
  SessionsMessagesUnsubscribeParamsSchema,
  type SessionsPatchParams,
  SessionsPatchParamsSchema,
  type SessionsPreviewParams,
  SessionsPreviewParamsSchema,
  type SessionsResetParams,
  SessionsResetParamsSchema,
  type SessionsResolveParams,
  SessionsResolveParamsSchema,
  type SessionsSendParams,
  SessionsSendParamsSchema,
  type SessionsUsageParams,
  SessionsUsageParamsSchema,
  type ShutdownEvent,
  ShutdownEventSchema,
  type SkillsBinsParams,
  SkillsBinsParamsSchema,
  type SkillsBinsResult,
  type SkillsDetailParams,
  SkillsDetailParamsSchema,
  type SkillsDetailResult,
  SkillsDetailResultSchema,
  type SkillsInstallParams,
  SkillsInstallParamsSchema,
  type SkillsSearchParams,
  SkillsSearchParamsSchema,
  type SkillsSearchResult,
  SkillsSearchResultSchema,
  type SkillsStatusParams,
  SkillsStatusParamsSchema,
  type SkillsUpdateParams,
  SkillsUpdateParamsSchema,
  type ToolsCatalogParams,
  ToolsCatalogParamsSchema,
  type ToolsCatalogResult,
  type McpServerConfig,
  type McpServersListParams,
  McpServersListParamsSchema,
  type McpServerSetParams,
  McpServerSetParamsSchema,
  type McpServerUnsetParams,
  McpServerUnsetParamsSchema,
  type McpServersResult,
  McpServersResultSchema,
  type McpServerMetadataParams,
  McpServerMetadataParamsSchema,
  type McpServerMetadataResult,
  McpServerMetadataResultSchema,
  type McpServerTestParams,
  McpServerTestParamsSchema,
  type McpServerTestResult,
  McpServerTestResultSchema,
  type McpOAuthStartParams,
  McpOAuthStartParamsSchema,
  type McpOAuthStartResult,
  McpOAuthStartResultSchema,
  type McpOAuthCallbackParams,
  McpOAuthCallbackParamsSchema,
  type McpOAuthCallbackResult,
  McpOAuthCallbackResultSchema,
  type McpOAuthStatusParams,
  McpOAuthStatusParamsSchema,
  type McpOAuthStatusResult,
  McpOAuthStatusResultSchema,
  type McpOAuthDisconnectParams,
  McpOAuthDisconnectParamsSchema,
  type McpOAuthRefreshParams,
  McpOAuthRefreshParamsSchema,
  type McpOAuthRefreshResult,
  McpOAuthRefreshResultSchema,
  type McpOAuthEmbeddedStartParams,
  McpOAuthEmbeddedStartParamsSchema,
  type McpOAuthEmbeddedStartResult,
  McpOAuthEmbeddedStartResultSchema,
  type McpOAuthEmbeddedPollParams,
  McpOAuthEmbeddedPollParamsSchema,
  type McpOAuthEmbeddedPollResult,
  McpOAuthEmbeddedPollResultSchema,
  type McpOAuthEmbeddedInputParams,
  McpOAuthEmbeddedInputParamsSchema,
  type McpOAuthEmbeddedInputResult,
  McpOAuthEmbeddedInputResultSchema,
  type McpOAuthEmbeddedCancelParams,
  McpOAuthEmbeddedCancelParamsSchema,
  type McpOAuthEmbeddedCancelResult,
  McpOAuthEmbeddedCancelResultSchema,
  type ToolsEffectiveParams,
  ToolsEffectiveParamsSchema,
  type ToolsEffectiveResult,
  type Snapshot,
  SnapshotSchema,
  type StateVersion,
  StateVersionSchema,
  type TalkModeParams,
  TalkModeParamsSchema,
  type TickEvent,
  TickEventSchema,
  type UpdateRunParams,
  UpdateRunParamsSchema,
  type WakeParams,
  WakeParamsSchema,
  type NodeWalletWeb3Params,
  NodeWalletWeb3ParamsSchema,
  type WalletLockParams,
  WalletLockParamsSchema,
  type WalletTokenAddParams,
  WalletTokenAddParamsSchema,
  type WalletTokenAddResult,
  WalletTokenAddResultSchema,
  type WalletSessionStatusResult,
  WalletSessionStatusResultSchema,
  type WalletUnlockParams,
  WalletUnlockParamsSchema,
  type WalletRecoveryPhraseSetParams,
  WalletRecoveryPhraseSetParamsSchema,
  type WalletRecoveryPhraseSetResult,
  WalletRecoveryPhraseSetResultSchema,
  type WalletSummaryParams,
  WalletBalanceSchema,
  type WalletNftCollection,
  WalletNftCollectionSchema,
  type WalletNftToken,
  WalletNftTokenSchema,
  WalletPublicAccountSchema,
  WalletSummaryParamsSchema,
  type WalletSummaryResult,
  WalletSummaryResultSchema,
  type WalletTokenBalance,
  WalletTokenBalanceSchema,
  type WebLoginStartParams,
  WebLoginStartParamsSchema,
  type WebLoginWaitParams,
  WebLoginWaitParamsSchema,
  type WizardCancelParams,
  WizardCancelParamsSchema,
  type WizardNextParams,
  WizardNextParamsSchema,
  type WizardNextResult,
  WizardNextResultSchema,
  type WizardStartParams,
  WizardStartParamsSchema,
  type WizardStartResult,
  WizardStartResultSchema,
  type WizardStatusParams,
  WizardStatusParamsSchema,
  type WizardStatusResult,
  WizardStatusResultSchema,
  type WizardStep,
  WizardStepSchema,
} from "./schema.js";

const ajv = new (AjvPkg as unknown as new (opts?: object) => import("ajv").default)({
  allErrors: true,
  strict: false,
  removeAdditional: false,
});

export type ProtocolValidator<T> = ((data: unknown) => data is T) & {
  errors: ErrorObject[] | null | undefined;
};

// Compile on first call: eagerly compiling every protocol schema at import cost ~1s of CLI startup.
function compileLazy<T>(schema: AnySchema): ProtocolValidator<T> {
  let compiled: ValidateFunction<T> | undefined;
  const validate = ((data: unknown): data is T => {
    compiled ??= ajv.compile<T>(schema);
    const ok = compiled(data);
    validate.errors = compiled.errors;
    return ok;
  }) as ProtocolValidator<T>;
  validate.errors = null;
  return validate;
}

export const validateCommandsListParams = compileLazy<CommandsListParams>(CommandsListParamsSchema);
export const validateConnectParams = compileLazy<ConnectParams>(ConnectParamsSchema);
export const validateRequestFrame = compileLazy<RequestFrame>(RequestFrameSchema);
export const validateResponseFrame = compileLazy<ResponseFrame>(ResponseFrameSchema);
export const validateEventFrame = compileLazy<EventFrame>(EventFrameSchema);
export const validateMessageActionParams =
  compileLazy<MessageActionParams>(MessageActionParamsSchema);
export const validateSendParams = compileLazy(SendParamsSchema);
export const validatePollParams = compileLazy<PollParams>(PollParamsSchema);
export const validateAgentParams = compileLazy(AgentParamsSchema);
export const validateAgentIdentityParams =
  compileLazy<AgentIdentityParams>(AgentIdentityParamsSchema);
export const validateAgentWaitParams = compileLazy<AgentWaitParams>(AgentWaitParamsSchema);
export const validateWakeParams = compileLazy<WakeParams>(WakeParamsSchema);
export const validateAgentsListParams = compileLazy<AgentsListParams>(AgentsListParamsSchema);
export const validateAgentsCreateParams = compileLazy<AgentsCreateParams>(AgentsCreateParamsSchema);
export const validateAgentsUpdateParams = compileLazy<AgentsUpdateParams>(AgentsUpdateParamsSchema);
export const validateAgentsDeleteParams = compileLazy<AgentsDeleteParams>(AgentsDeleteParamsSchema);
export const validateAgentsFilesListParams = compileLazy<AgentsFilesListParams>(
  AgentsFilesListParamsSchema,
);
export const validateAgentsFilesGetParams = compileLazy<AgentsFilesGetParams>(
  AgentsFilesGetParamsSchema,
);
export const validateAgentsFilesSetParams = compileLazy<AgentsFilesSetParams>(
  AgentsFilesSetParamsSchema,
);
export const validateFilesListParams = compileLazy<FilesListParams>(FilesListParamsSchema);
export const validateFilesReadParams = compileLazy<FilesReadParams>(FilesReadParamsSchema);
export const validateFilesWriteParams = compileLazy<FilesWriteParams>(FilesWriteParamsSchema);
export const validateFilesDeleteParams = compileLazy<FilesDeleteParams>(FilesDeleteParamsSchema);
export const validateFilesRenameParams = compileLazy<FilesRenameParams>(FilesRenameParamsSchema);
export const validateFilesMkdirParams = compileLazy<FilesMkdirParams>(FilesMkdirParamsSchema);
export const validateAgentsMemoryGraphParams = compileLazy<AgentsMemoryGraphParams>(
  AgentsMemoryGraphParamsSchema,
);
export const validateContactsListParams = compileLazy<ContactsListParams>(ContactsListParamsSchema);
export const validateContactsSaveParams = compileLazy<ContactsSaveParams>(ContactsSaveParamsSchema);
export const validateContactsDeleteParams = compileLazy<ContactsDeleteParams>(
  ContactsDeleteParamsSchema,
);
export const validateNodePairRequestParams = compileLazy<NodePairRequestParams>(
  NodePairRequestParamsSchema,
);
export const validateNodePairListParams = compileLazy<NodePairListParams>(NodePairListParamsSchema);
export const validateNodePairApproveParams = compileLazy<NodePairApproveParams>(
  NodePairApproveParamsSchema,
);
export const validateNodePairRejectParams = compileLazy<NodePairRejectParams>(
  NodePairRejectParamsSchema,
);
export const validateNodePairVerifyParams = compileLazy<NodePairVerifyParams>(
  NodePairVerifyParamsSchema,
);
export const validateNodeRenameParams = compileLazy<NodeRenameParams>(NodeRenameParamsSchema);
export const validateNodeListParams = compileLazy<NodeListParams>(NodeListParamsSchema);
export const validateNodePendingAckParams = compileLazy<NodePendingAckParams>(
  NodePendingAckParamsSchema,
);
export const validateNodeDescribeParams = compileLazy<NodeDescribeParams>(NodeDescribeParamsSchema);
export const validateNodeInvokeParams = compileLazy<NodeInvokeParams>(NodeInvokeParamsSchema);
export const validateNodeInvokeResultParams = compileLazy<NodeInvokeResultParams>(
  NodeInvokeResultParamsSchema,
);
export const validateNodeEventParams = compileLazy<NodeEventParams>(NodeEventParamsSchema);
export const validateNodePendingDrainParams = compileLazy<NodePendingDrainParams>(
  NodePendingDrainParamsSchema,
);
export const validateNodePendingEnqueueParams = compileLazy<NodePendingEnqueueParams>(
  NodePendingEnqueueParamsSchema,
);
export const validateCanvasDocumentCreateParams = compileLazy<CanvasDocumentCreateParams>(
  CanvasDocumentCreateParamsSchema,
);
export const validateCanvasDocumentUpdateParams = compileLazy<CanvasDocumentUpdateParams>(
  CanvasDocumentUpdateParamsSchema,
);
export const validateCanvasDocumentCreateResult = compileLazy<CanvasDocumentCreateResult>(
  CanvasDocumentCreateResultSchema,
);
export const validateCanvasDocumentListParams = compileLazy<CanvasDocumentListParams>(
  CanvasDocumentListParamsSchema,
);
export const validateCanvasDocumentListResult = compileLazy<CanvasDocumentListResult>(
  CanvasDocumentListResultSchema,
);
export const validatePushTestParams = compileLazy<PushTestParams>(PushTestParamsSchema);
export const validateSecretsResolveParams = compileLazy<SecretsResolveParams>(
  SecretsResolveParamsSchema,
);
export const validateSecretsResolveResult = compileLazy<SecretsResolveResult>(
  SecretsResolveResultSchema,
);
export const validateSessionsListParams = compileLazy<SessionsListParams>(SessionsListParamsSchema);
export const validateSessionsPreviewParams = compileLazy<SessionsPreviewParams>(
  SessionsPreviewParamsSchema,
);
export const validateSessionsResolveParams = compileLazy<SessionsResolveParams>(
  SessionsResolveParamsSchema,
);
export const validateSessionsCreateParams = compileLazy<SessionsCreateParams>(
  SessionsCreateParamsSchema,
);
export const validateSessionsSendParams = compileLazy<SessionsSendParams>(SessionsSendParamsSchema);
export const validateSessionsMessagesSubscribeParams = compileLazy<SessionsMessagesSubscribeParams>(
  SessionsMessagesSubscribeParamsSchema,
);
export const validateSessionsMessagesUnsubscribeParams =
  compileLazy<SessionsMessagesUnsubscribeParams>(SessionsMessagesUnsubscribeParamsSchema);
export const validateSessionsAbortParams =
  compileLazy<SessionsAbortParams>(SessionsAbortParamsSchema);
export const validateSessionsPatchParams =
  compileLazy<SessionsPatchParams>(SessionsPatchParamsSchema);
export const validateSessionsResetParams =
  compileLazy<SessionsResetParams>(SessionsResetParamsSchema);
export const validateSessionsDeleteParams = compileLazy<SessionsDeleteParams>(
  SessionsDeleteParamsSchema,
);
export const validateSessionsCompactParams = compileLazy<SessionsCompactParams>(
  SessionsCompactParamsSchema,
);
export const validateSessionsCompactionListParams = compileLazy<SessionsCompactionListParams>(
  SessionsCompactionListParamsSchema,
);
export const validateSessionsCompactionGetParams = compileLazy<SessionsCompactionGetParams>(
  SessionsCompactionGetParamsSchema,
);
export const validateSessionsCompactionBranchParams = compileLazy<SessionsCompactionBranchParams>(
  SessionsCompactionBranchParamsSchema,
);
export const validateSessionsCompactionRestoreParams = compileLazy<SessionsCompactionRestoreParams>(
  SessionsCompactionRestoreParamsSchema,
);
export const validateSessionsUsageParams =
  compileLazy<SessionsUsageParams>(SessionsUsageParamsSchema);
export const validateConfigGetParams = compileLazy<ConfigGetParams>(ConfigGetParamsSchema);
export const validateConfigSetParams = compileLazy<ConfigSetParams>(ConfigSetParamsSchema);
export const validateConfigApplyParams = compileLazy<ConfigApplyParams>(ConfigApplyParamsSchema);
export const validateConfigPatchParams = compileLazy<ConfigPatchParams>(ConfigPatchParamsSchema);
export const validateConfigSchemaParams = compileLazy<ConfigSchemaParams>(ConfigSchemaParamsSchema);
export const validateConfigBackupsParams =
  compileLazy<ConfigBackupsParams>(ConfigBackupsParamsSchema);
export const validateConfigBackupRestoreParams = compileLazy<ConfigBackupRestoreParams>(
  ConfigBackupRestoreParamsSchema,
);
export const validateConfigSchemaLookupParams = compileLazy<ConfigSchemaLookupParams>(
  ConfigSchemaLookupParamsSchema,
);
export const validateConfigSchemaLookupResult = compileLazy<ConfigSchemaLookupResult>(
  ConfigSchemaLookupResultSchema,
);
export const validateWizardStartParams = compileLazy<WizardStartParams>(WizardStartParamsSchema);
export const validateWizardNextParams = compileLazy<WizardNextParams>(WizardNextParamsSchema);
export const validateWizardCancelParams = compileLazy<WizardCancelParams>(WizardCancelParamsSchema);
export const validateWizardStatusParams = compileLazy<WizardStatusParams>(WizardStatusParamsSchema);
export const validateTalkModeParams = compileLazy<TalkModeParams>(TalkModeParamsSchema);
export const validateTalkConfigParams = compileLazy<TalkConfigParams>(TalkConfigParamsSchema);
export const validateTalkConfigResult = compileLazy<TalkConfigResult>(TalkConfigResultSchema);
export const validateTalkRealtimeSessionParams = compileLazy<TalkRealtimeSessionParams>(
  TalkRealtimeSessionParamsSchema,
);
export const validateTalkRealtimeSessionResult = compileLazy<TalkRealtimeSessionResult>(
  TalkRealtimeSessionResultSchema,
);
export const validateTalkSpeakParams = compileLazy<TalkSpeakParams>(TalkSpeakParamsSchema);
export const validateTalkSpeakResult = compileLazy<TalkSpeakResult>(TalkSpeakResultSchema);
export const validateChannelsStatusParams = compileLazy<ChannelsStatusParams>(
  ChannelsStatusParamsSchema,
);
export const validateChannelsStartParams =
  compileLazy<ChannelsStartParams>(ChannelsStartParamsSchema);
export const validateChannelsRestartParams = compileLazy<ChannelsRestartParams>(
  ChannelsRestartParamsSchema,
);
export const validateChannelsLogoutParams = compileLazy<ChannelsLogoutParams>(
  ChannelsLogoutParamsSchema,
);
export const validateChannelsDeleteParams = compileLazy<ChannelsDeleteParams>(
  ChannelsDeleteParamsSchema,
);
export const validateModelsListParams = compileLazy<ModelsListParams>(ModelsListParamsSchema);
export const validateSkillsStatusParams = compileLazy<SkillsStatusParams>(SkillsStatusParamsSchema);
export const validateToolsCatalogParams = compileLazy<ToolsCatalogParams>(ToolsCatalogParamsSchema);
export const validateMcpServersListParams = compileLazy<McpServersListParams>(
  McpServersListParamsSchema,
);
export const validateMcpServerSetParams = compileLazy<McpServerSetParams>(McpServerSetParamsSchema);
export const validateMcpServerUnsetParams = compileLazy<McpServerUnsetParams>(
  McpServerUnsetParamsSchema,
);
export const validateMcpServerMetadataParams = compileLazy<McpServerMetadataParams>(
  McpServerMetadataParamsSchema,
);
export const validateMcpServerTestParams =
  compileLazy<McpServerTestParams>(McpServerTestParamsSchema);
export const validateMcpOAuthStartParams =
  compileLazy<McpOAuthStartParams>(McpOAuthStartParamsSchema);
export const validateMcpOAuthCallbackParams = compileLazy<McpOAuthCallbackParams>(
  McpOAuthCallbackParamsSchema,
);
export const validateMcpOAuthStatusParams = compileLazy<McpOAuthStatusParams>(
  McpOAuthStatusParamsSchema,
);
export const validateMcpOAuthDisconnectParams = compileLazy<McpOAuthDisconnectParams>(
  McpOAuthDisconnectParamsSchema,
);
export const validateMcpOAuthRefreshParams = compileLazy<McpOAuthRefreshParams>(
  McpOAuthRefreshParamsSchema,
);
export const validateMcpOAuthEmbeddedStartParams = compileLazy<McpOAuthEmbeddedStartParams>(
  McpOAuthEmbeddedStartParamsSchema,
);
export const validateMcpOAuthEmbeddedPollParams = compileLazy<McpOAuthEmbeddedPollParams>(
  McpOAuthEmbeddedPollParamsSchema,
);
export const validateMcpOAuthEmbeddedInputParams = compileLazy<McpOAuthEmbeddedInputParams>(
  McpOAuthEmbeddedInputParamsSchema,
);
export const validateMcpOAuthEmbeddedCancelParams = compileLazy<McpOAuthEmbeddedCancelParams>(
  McpOAuthEmbeddedCancelParamsSchema,
);
export const validateToolsEffectiveParams = compileLazy<ToolsEffectiveParams>(
  ToolsEffectiveParamsSchema,
);
export const validateSkillsBinsParams = compileLazy<SkillsBinsParams>(SkillsBinsParamsSchema);
export const validateSkillsInstallParams =
  compileLazy<SkillsInstallParams>(SkillsInstallParamsSchema);
export const validateSkillsUpdateParams = compileLazy<SkillsUpdateParams>(SkillsUpdateParamsSchema);
export const validateSkillsSearchParams = compileLazy<SkillsSearchParams>(SkillsSearchParamsSchema);
export const validateSkillsDetailParams = compileLazy<SkillsDetailParams>(SkillsDetailParamsSchema);
export const validateCronListParams = compileLazy<CronListParams>(CronListParamsSchema);
export const validateCronStatusParams = compileLazy<CronStatusParams>(CronStatusParamsSchema);
export const validateCronAddParams = compileLazy<CronAddParams>(CronAddParamsSchema);
export const validateCronUpdateParams = compileLazy<CronUpdateParams>(CronUpdateParamsSchema);
export const validateCronRemoveParams = compileLazy<CronRemoveParams>(CronRemoveParamsSchema);
export const validateCronRunParams = compileLazy<CronRunParams>(CronRunParamsSchema);
export const validateCronRunsParams = compileLazy<CronRunsParams>(CronRunsParamsSchema);
export const validateDevicePairListParams = compileLazy<DevicePairListParams>(
  DevicePairListParamsSchema,
);
export const validateDevicePairApproveParams = compileLazy<DevicePairApproveParams>(
  DevicePairApproveParamsSchema,
);
export const validateDevicePairRejectParams = compileLazy<DevicePairRejectParams>(
  DevicePairRejectParamsSchema,
);
export const validateDevicePairRemoveParams = compileLazy<DevicePairRemoveParams>(
  DevicePairRemoveParamsSchema,
);
export const validateDeviceTokenRotateParams = compileLazy<DeviceTokenRotateParams>(
  DeviceTokenRotateParamsSchema,
);
export const validateDeviceTokenRevokeParams = compileLazy<DeviceTokenRevokeParams>(
  DeviceTokenRevokeParamsSchema,
);
export const validateExecApprovalsGetParams = compileLazy<ExecApprovalsGetParams>(
  ExecApprovalsGetParamsSchema,
);
export const validateExecApprovalsSetParams = compileLazy<ExecApprovalsSetParams>(
  ExecApprovalsSetParamsSchema,
);
export const validateExecApprovalGetParams = compileLazy<ExecApprovalGetParams>(
  ExecApprovalGetParamsSchema,
);
export const validateExecApprovalRequestParams = compileLazy<ExecApprovalRequestParams>(
  ExecApprovalRequestParamsSchema,
);
export const validateExecApprovalResolveParams = compileLazy<ExecApprovalResolveParams>(
  ExecApprovalResolveParamsSchema,
);
export const validatePluginApprovalRequestParams = compileLazy<PluginApprovalRequestParams>(
  PluginApprovalRequestParamsSchema,
);
export const validatePluginApprovalResolveParams = compileLazy<PluginApprovalResolveParams>(
  PluginApprovalResolveParamsSchema,
);
export const validateSecretRequestParams =
  compileLazy<SecretRequestParams>(SecretRequestParamsSchema);
export const validateSecretWaitRequestParams = compileLazy<SecretWaitRequestParams>(
  SecretWaitRequestParamsSchema,
);
export const validateSecretResolveParams =
  compileLazy<SecretResolveParams>(SecretResolveParamsSchema);

export const validatePluginsStatusParams =
  compileLazy<PluginsStatusParams>(PluginsStatusParamsSchema);
export const validatePluginsSearchParams =
  compileLazy<PluginsSearchParams>(PluginsSearchParamsSchema);
export const validatePluginsDetailParams =
  compileLazy<PluginsDetailParams>(PluginsDetailParamsSchema);
export const validatePluginsInstallParams = compileLazy<PluginsInstallParams>(
  PluginsInstallParamsSchema,
);
export const validatePluginsUpdateParams =
  compileLazy<PluginsUpdateParams>(PluginsUpdateParamsSchema);
export const validatePluginsUninstallParams = compileLazy<PluginsUninstallParams>(
  PluginsUninstallParamsSchema,
);
export const validateExecApprovalsNodeGetParams = compileLazy<ExecApprovalsNodeGetParams>(
  ExecApprovalsNodeGetParamsSchema,
);
export const validateExecApprovalsNodeSetParams = compileLazy<ExecApprovalsNodeSetParams>(
  ExecApprovalsNodeSetParamsSchema,
);
export const validateLogsTailParams = compileLazy<LogsTailParams>(LogsTailParamsSchema);
export const validateChatHistoryParams = compileLazy(ChatHistoryParamsSchema);
export const validateChatSendParams = compileLazy(ChatSendParamsSchema);
export const validateChatAbortParams = compileLazy<ChatAbortParams>(ChatAbortParamsSchema);
export const validateChatInjectParams = compileLazy<ChatInjectParams>(ChatInjectParamsSchema);
export const validateChatEvent = compileLazy(ChatEventSchema);
export const validateUpdateRunParams = compileLazy<UpdateRunParams>(UpdateRunParamsSchema);
export const validateWebLoginStartParams =
  compileLazy<WebLoginStartParams>(WebLoginStartParamsSchema);
export const validateWebLoginWaitParams = compileLazy<WebLoginWaitParams>(WebLoginWaitParamsSchema);
export const validateWalletSummaryParams =
  compileLazy<WalletSummaryParams>(WalletSummaryParamsSchema);
export const validateWalletSummaryResult =
  compileLazy<WalletSummaryResult>(WalletSummaryResultSchema);
export const validateWalletRecoveryPhraseSetParams = compileLazy<WalletRecoveryPhraseSetParams>(
  WalletRecoveryPhraseSetParamsSchema,
);
export const validateWalletRecoveryPhraseSetResult = compileLazy<WalletRecoveryPhraseSetResult>(
  WalletRecoveryPhraseSetResultSchema,
);
export const validateWalletUnlockParams = compileLazy<WalletUnlockParams>(WalletUnlockParamsSchema);
export const validateWalletLockParams = compileLazy<WalletLockParams>(WalletLockParamsSchema);
export const validateWalletTokenAddParams = compileLazy<WalletTokenAddParams>(
  WalletTokenAddParamsSchema,
);
export const validateNodeWalletWeb3Params = compileLazy<NodeWalletWeb3Params>(
  NodeWalletWeb3ParamsSchema,
);

export function formatValidationErrors(errors: ErrorObject[] | null | undefined) {
  if (!errors?.length) {
    return "unknown validation error";
  }

  const parts: string[] = [];

  for (const err of errors) {
    const keyword = typeof err?.keyword === "string" ? err.keyword : "";
    const instancePath = typeof err?.instancePath === "string" ? err.instancePath : "";

    if (keyword === "additionalProperties") {
      const params = err?.params as { additionalProperty?: unknown } | undefined;
      const additionalProperty = params?.additionalProperty;
      if (typeof additionalProperty === "string" && additionalProperty.trim()) {
        const where = instancePath ? `at ${instancePath}` : "at root";
        parts.push(`${where}: unexpected property '${additionalProperty}'`);
        continue;
      }
    }

    const message =
      typeof err?.message === "string" && err.message.trim() ? err.message : "validation error";
    const where = instancePath ? `at ${instancePath}: ` : "";
    parts.push(`${where}${message}`);
  }

  // De-dupe while preserving order.
  const unique = Array.from(new Set(parts.filter((part) => part.trim())));
  if (!unique.length) {
    const fallback = ajv.errorsText(errors, { separator: "; " });
    return fallback || "unknown validation error";
  }
  return unique.join("; ");
}

export {
  ConnectParamsSchema,
  HelloOkSchema,
  RequestFrameSchema,
  ResponseFrameSchema,
  EventFrameSchema,
  GatewayFrameSchema,
  PresenceEntrySchema,
  SnapshotSchema,
  ErrorShapeSchema,
  StateVersionSchema,
  AgentEventSchema,
  MessageActionParamsSchema,
  ChatEventSchema,
  SendParamsSchema,
  PollParamsSchema,
  AgentParamsSchema,
  AgentIdentityParamsSchema,
  AgentIdentityResultSchema,
  WakeParamsSchema,
  PushTestParamsSchema,
  PushTestResultSchema,
  NodePairRequestParamsSchema,
  NodePairListParamsSchema,
  NodePairApproveParamsSchema,
  NodePairRejectParamsSchema,
  NodePairVerifyParamsSchema,
  NodeListParamsSchema,
  NodePendingAckParamsSchema,
  NodeInvokeParamsSchema,
  NodePendingDrainParamsSchema,
  NodePendingDrainResultSchema,
  NodePendingEnqueueParamsSchema,
  NodePendingEnqueueResultSchema,
  CanvasDocumentCreateParamsSchema,
  CanvasDocumentUpdateParamsSchema,
  CanvasDocumentCreateResultSchema,
  CanvasDocumentListParamsSchema,
  CanvasDocumentListResultSchema,
  SessionsListParamsSchema,
  SessionsPreviewParamsSchema,
  SessionsResolveParamsSchema,
  SessionsCompactionListParamsSchema,
  SessionsCompactionGetParamsSchema,
  SessionsCompactionBranchParamsSchema,
  SessionsCompactionRestoreParamsSchema,
  SessionsCreateParamsSchema,
  SessionsSendParamsSchema,
  SessionsAbortParamsSchema,
  SessionsPatchParamsSchema,
  SessionsResetParamsSchema,
  SessionsDeleteParamsSchema,
  SessionsCompactParamsSchema,
  SessionsUsageParamsSchema,
  ConfigGetParamsSchema,
  ConfigSetParamsSchema,
  ConfigApplyParamsSchema,
  ConfigPatchParamsSchema,
  ConfigSchemaParamsSchema,
  ConfigBackupsParamsSchema,
  ConfigBackupRestoreParamsSchema,
  ConfigSchemaLookupParamsSchema,
  ConfigSchemaResponseSchema,
  ConfigSchemaLookupResultSchema,
  WizardStartParamsSchema,
  WizardNextParamsSchema,
  WizardCancelParamsSchema,
  WizardStatusParamsSchema,
  WizardStepSchema,
  WizardNextResultSchema,
  WizardStartResultSchema,
  WizardStatusResultSchema,
  TalkConfigParamsSchema,
  TalkConfigResultSchema,
  TalkRealtimeSessionParamsSchema,
  TalkRealtimeSessionResultSchema,
  TalkSpeakParamsSchema,
  TalkSpeakResultSchema,
  ChannelsStatusParamsSchema,
  ChannelsStatusResultSchema,
  ChannelsStartParamsSchema,
  ChannelsRestartParamsSchema,
  ChannelsLogoutParamsSchema,
  ChannelsDeleteParamsSchema,
  WebLoginStartParamsSchema,
  WebLoginWaitParamsSchema,
  WalletRecoveryPhraseSetParamsSchema,
  WalletRecoveryPhraseSetResultSchema,
  WalletUnlockParamsSchema,
  WalletLockParamsSchema,
  WalletTokenAddParamsSchema,
  WalletTokenAddResultSchema,
  WalletSessionStatusResultSchema,
  NodeWalletWeb3ParamsSchema,
  WalletSummaryParamsSchema,
  WalletSummaryResultSchema,
  WalletPublicAccountSchema,
  WalletBalanceSchema,
  WalletTokenBalanceSchema,
  WalletNftTokenSchema,
  WalletNftCollectionSchema,
  AgentSummarySchema,
  AgentsFileEntrySchema,
  AgentsCreateParamsSchema,
  AgentsCreateResultSchema,
  AgentsUpdateParamsSchema,
  AgentsUpdateResultSchema,
  AgentsDeleteParamsSchema,
  AgentsDeleteResultSchema,
  AgentsFilesListParamsSchema,
  AgentsFilesListResultSchema,
  AgentsFilesGetParamsSchema,
  AgentsFilesGetResultSchema,
  AgentsFilesSetParamsSchema,
  AgentsFilesSetResultSchema,
  AgentsListParamsSchema,
  AgentsListResultSchema,
  ContactMessengerIdSchema,
  ContactEntrySchema,
  ContactsListParamsSchema,
  ContactsListResultSchema,
  ContactsSaveParamsSchema,
  ContactsSaveResultSchema,
  ContactsDeleteParamsSchema,
  ContactsDeleteResultSchema,
  FilesEntrySchema,
  FilesListParamsSchema,
  FilesListResultSchema,
  FilesReadParamsSchema,
  FilesReadResultSchema,
  FilesWriteParamsSchema,
  FilesWriteResultSchema,
  FilesDeleteParamsSchema,
  FilesRenameParamsSchema,
  FilesMkdirParamsSchema,
  FilesOkResultSchema,
  CommandsListParamsSchema,
  CommandsListResultSchema,
  ModelsListParamsSchema,
  SkillsStatusParamsSchema,
  ToolsCatalogParamsSchema,
  McpServersListParamsSchema,
  McpServerSetParamsSchema,
  McpServerUnsetParamsSchema,
  McpServersResultSchema,
  McpServerMetadataParamsSchema,
  McpServerMetadataResultSchema,
  McpServerTestParamsSchema,
  McpServerTestResultSchema,
  McpOAuthStartParamsSchema,
  McpOAuthStartResultSchema,
  McpOAuthCallbackParamsSchema,
  McpOAuthCallbackResultSchema,
  McpOAuthStatusParamsSchema,
  McpOAuthStatusResultSchema,
  McpOAuthDisconnectParamsSchema,
  McpOAuthRefreshParamsSchema,
  McpOAuthRefreshResultSchema,
  McpOAuthEmbeddedStartParamsSchema,
  McpOAuthEmbeddedStartResultSchema,
  McpOAuthEmbeddedPollParamsSchema,
  McpOAuthEmbeddedPollResultSchema,
  McpOAuthEmbeddedInputParamsSchema,
  McpOAuthEmbeddedInputResultSchema,
  McpOAuthEmbeddedCancelParamsSchema,
  McpOAuthEmbeddedCancelResultSchema,
  ToolsEffectiveParamsSchema,
  SkillsInstallParamsSchema,
  SkillsSearchParamsSchema,
  SkillsSearchResultSchema,
  SkillsDetailParamsSchema,
  SkillsDetailResultSchema,
  SkillsUpdateParamsSchema,
  PluginsStatusParamsSchema,
  PluginsStatusResultSchema,
  PluginsSearchParamsSchema,
  PluginsSearchResultSchema,
  PluginsDetailParamsSchema,
  PluginsDetailResultSchema,
  PluginsInstallParamsSchema,
  PluginsInstallResultSchema,
  PluginsUpdateParamsSchema,
  PluginsUpdateResultSchema,
  PluginsUninstallParamsSchema,
  PluginsUninstallResultSchema,
  CronJobSchema,
  CronListParamsSchema,
  CronStatusParamsSchema,
  CronAddParamsSchema,
  CronUpdateParamsSchema,
  CronRemoveParamsSchema,
  CronRunParamsSchema,
  CronRunsParamsSchema,
  LogsTailParamsSchema,
  LogsTailResultSchema,
  ExecApprovalsGetParamsSchema,
  ExecApprovalsSetParamsSchema,
  ExecApprovalGetParamsSchema,
  ExecApprovalRequestParamsSchema,
  ExecApprovalResolveParamsSchema,
  ChatHistoryParamsSchema,
  ChatSendParamsSchema,
  ChatInjectParamsSchema,
  UpdateRunParamsSchema,
  TickEventSchema,
  ShutdownEventSchema,
  ProtocolSchemas,
  PROTOCOL_VERSION,
  ErrorCodes,
  errorShape,
};

export type {
  GatewayFrame,
  ConnectParams,
  HelloOk,
  RequestFrame,
  ResponseFrame,
  EventFrame,
  PresenceEntry,
  Snapshot,
  ErrorShape,
  StateVersion,
  AgentEvent,
  AgentIdentityParams,
  AgentIdentityResult,
  AgentWaitParams,
  ChatEvent,
  TickEvent,
  ShutdownEvent,
  WakeParams,
  NodePairRequestParams,
  NodePairListParams,
  NodePairApproveParams,
  DevicePairListParams,
  DevicePairApproveParams,
  DevicePairRejectParams,
  ConfigGetParams,
  ConfigSetParams,
  ConfigApplyParams,
  ConfigPatchParams,
  ConfigSchemaParams,
  ConfigBackupsParams,
  ConfigBackupRestoreParams,
  ConfigSchemaResponse,
  WizardStartParams,
  WizardNextParams,
  WizardCancelParams,
  WizardStatusParams,
  WizardStep,
  WizardNextResult,
  WizardStartResult,
  WizardStatusResult,
  TalkConfigParams,
  TalkConfigResult,
  TalkRealtimeSessionParams,
  TalkRealtimeSessionResult,
  TalkSpeakParams,
  TalkSpeakResult,
  TalkModeParams,
  ChannelsStatusParams,
  ChannelsStatusResult,
  ChannelsStartParams,
  ChannelsRestartParams,
  ChannelsLogoutParams,
  ChannelsDeleteParams,
  WebLoginStartParams,
  WebLoginWaitParams,
  AgentSummary,
  AgentsFileEntry,
  AgentsCreateParams,
  AgentsCreateResult,
  AgentsUpdateParams,
  AgentsUpdateResult,
  AgentsDeleteParams,
  AgentsDeleteResult,
  AgentsFilesListParams,
  AgentsFilesListResult,
  AgentsFilesGetParams,
  AgentsFilesGetResult,
  AgentsFilesSetParams,
  AgentsFilesSetResult,
  AgentsListParams,
  AgentsListResult,
  ContactMessengerId,
  ContactEntry,
  ContactsListParams,
  ContactsListResult,
  ContactsSaveParams,
  ContactsSaveResult,
  ContactsDeleteParams,
  ContactsDeleteResult,
  FilesEntry,
  FilesListParams,
  FilesListResult,
  FilesReadParams,
  FilesReadResult,
  FilesWriteParams,
  FilesWriteResult,
  FilesDeleteParams,
  FilesRenameParams,
  FilesMkdirParams,
  FilesOkResult,
  CommandsListParams,
  CommandsListResult,
  CommandEntry,
  SkillsStatusParams,
  ToolsCatalogParams,
  ToolsCatalogResult,
  McpServerConfig,
  McpServersListParams,
  McpServerSetParams,
  McpServerUnsetParams,
  McpServersResult,
  McpServerMetadataParams,
  McpServerMetadataResult,
  McpServerTestParams,
  McpServerTestResult,
  McpOAuthStartParams,
  McpOAuthStartResult,
  McpOAuthCallbackParams,
  McpOAuthCallbackResult,
  McpOAuthStatusParams,
  McpOAuthStatusResult,
  McpOAuthDisconnectParams,
  McpOAuthRefreshParams,
  McpOAuthRefreshResult,
  McpOAuthEmbeddedStartParams,
  McpOAuthEmbeddedStartResult,
  McpOAuthEmbeddedPollParams,
  McpOAuthEmbeddedPollResult,
  McpOAuthEmbeddedInputParams,
  McpOAuthEmbeddedInputResult,
  McpOAuthEmbeddedCancelParams,
  McpOAuthEmbeddedCancelResult,
  ToolsEffectiveParams,
  ToolsEffectiveResult,
  SkillsBinsParams,
  SkillsBinsResult,
  SkillsSearchParams,
  SkillsSearchResult,
  SkillsDetailParams,
  SkillsDetailResult,
  SkillsInstallParams,
  SkillsUpdateParams,
  PluginsStatusParams,
  PluginsStatusResult,
  PluginsSearchParams,
  PluginsSearchResult,
  PluginsDetailParams,
  PluginsDetailResult,
  PluginsInstallParams,
  PluginsInstallResult,
  PluginsUpdateParams,
  PluginsUpdateResult,
  PluginsUninstallParams,
  PluginsUninstallResult,
  NodePairRejectParams,
  NodePairVerifyParams,
  NodeListParams,
  NodeInvokeParams,
  NodeInvokeResultParams,
  NodeEventParams,
  NodePendingDrainParams,
  NodePendingDrainResult,
  NodePendingEnqueueParams,
  NodePendingEnqueueResult,
  CanvasDocumentCreateParams,
  CanvasDocumentUpdateParams,
  CanvasDocumentCreateResult,
  CanvasDocumentListParams,
  CanvasDocumentListResult,
  SessionsListParams,
  SessionsPreviewParams,
  SessionsResolveParams,
  SessionsPatchParams,
  SessionsPatchResult,
  SessionsResetParams,
  SessionsDeleteParams,
  SessionsCompactParams,
  SessionsUsageParams,
  CronJob,
  CronListParams,
  CronStatusParams,
  CronAddParams,
  CronUpdateParams,
  CronRemoveParams,
  CronRunParams,
  CronRunsParams,
  CronRunLogEntry,
  ExecApprovalsGetParams,
  ExecApprovalsSetParams,
  ExecApprovalsSnapshot,
  ExecApprovalGetParams,
  ExecApprovalRequestParams,
  ExecApprovalResolveParams,
  LogsTailParams,
  LogsTailResult,
  PollParams,
  UpdateRunParams,
  ChatInjectParams,
  WalletSummaryParams,
  WalletSummaryResult,
  WalletTokenBalance,
  WalletNftToken,
  WalletNftCollection,
  WalletRecoveryPhraseSetParams,
  WalletRecoveryPhraseSetResult,
  WalletUnlockParams,
  WalletLockParams,
  WalletTokenAddParams,
  WalletTokenAddResult,
  WalletSessionStatusResult,
  NodeWalletWeb3Params,
};
