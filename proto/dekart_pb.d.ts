// package: 
// file: dekart.proto

import * as jspb from "google-protobuf";

export class SaveMapPreviewRequest extends jspb.Message {
  getReportId(): string;
  setReportId(value: string): void;

  getMapPreviewDataUri(): string;
  setMapPreviewDataUri(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): SaveMapPreviewRequest.AsObject;
  static toObject(includeInstance: boolean, msg: SaveMapPreviewRequest): SaveMapPreviewRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: SaveMapPreviewRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): SaveMapPreviewRequest;
  static deserializeBinaryFromReader(message: SaveMapPreviewRequest, reader: jspb.BinaryReader): SaveMapPreviewRequest;
}

export namespace SaveMapPreviewRequest {
  export type AsObject = {
    reportId: string,
    mapPreviewDataUri: string,
  }
}

export class SaveMapPreviewResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): SaveMapPreviewResponse.AsObject;
  static toObject(includeInstance: boolean, msg: SaveMapPreviewResponse): SaveMapPreviewResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: SaveMapPreviewResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): SaveMapPreviewResponse;
  static deserializeBinaryFromReader(message: SaveMapPreviewResponse, reader: jspb.BinaryReader): SaveMapPreviewResponse;
}

export namespace SaveMapPreviewResponse {
  export type AsObject = {
  }
}

export class CreateReportSnapshotRequest extends jspb.Message {
  getReportId(): string;
  setReportId(value: string): void;

  hasZoom(): boolean;
  clearZoom(): void;
  getZoom(): number;
  setZoom(value: number): void;

  hasLat(): boolean;
  clearLat(): void;
  getLat(): number;
  setLat(value: number): void;

  hasLon(): boolean;
  clearLon(): void;
  getLon(): number;
  setLon(value: number): void;

  getIncludeWidgets(): boolean;
  setIncludeWidgets(value: boolean): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateReportSnapshotRequest.AsObject;
  static toObject(includeInstance: boolean, msg: CreateReportSnapshotRequest): CreateReportSnapshotRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CreateReportSnapshotRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateReportSnapshotRequest;
  static deserializeBinaryFromReader(message: CreateReportSnapshotRequest, reader: jspb.BinaryReader): CreateReportSnapshotRequest;
}

export namespace CreateReportSnapshotRequest {
  export type AsObject = {
    reportId: string,
    zoom: number,
    lat: number,
    lon: number,
    includeWidgets: boolean,
  }
}

export class CreateReportSnapshotResponse extends jspb.Message {
  getSnapshotUrl(): string;
  setSnapshotUrl(value: string): void;

  getExpiresIn(): number;
  setExpiresIn(value: number): void;

  getSnapshotRenderUrl(): string;
  setSnapshotRenderUrl(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateReportSnapshotResponse.AsObject;
  static toObject(includeInstance: boolean, msg: CreateReportSnapshotResponse): CreateReportSnapshotResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CreateReportSnapshotResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateReportSnapshotResponse;
  static deserializeBinaryFromReader(message: CreateReportSnapshotResponse, reader: jspb.BinaryReader): CreateReportSnapshotResponse;
}

export namespace CreateReportSnapshotResponse {
  export type AsObject = {
    snapshotUrl: string,
    expiresIn: number,
    snapshotRenderUrl: string,
  }
}

export class RestoreReportSnapshotRequest extends jspb.Message {
  getReportId(): string;
  setReportId(value: string): void;

  getVersionId(): string;
  setVersionId(value: string): void;

  getDatasetSnapshotId(): string;
  setDatasetSnapshotId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RestoreReportSnapshotRequest.AsObject;
  static toObject(includeInstance: boolean, msg: RestoreReportSnapshotRequest): RestoreReportSnapshotRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: RestoreReportSnapshotRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RestoreReportSnapshotRequest;
  static deserializeBinaryFromReader(message: RestoreReportSnapshotRequest, reader: jspb.BinaryReader): RestoreReportSnapshotRequest;
}

export namespace RestoreReportSnapshotRequest {
  export type AsObject = {
    reportId: string,
    versionId: string,
    datasetSnapshotId: string,
  }
}

export class RestoreReportSnapshotResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RestoreReportSnapshotResponse.AsObject;
  static toObject(includeInstance: boolean, msg: RestoreReportSnapshotResponse): RestoreReportSnapshotResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: RestoreReportSnapshotResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RestoreReportSnapshotResponse;
  static deserializeBinaryFromReader(message: RestoreReportSnapshotResponse, reader: jspb.BinaryReader): RestoreReportSnapshotResponse;
}

export namespace RestoreReportSnapshotResponse {
  export type AsObject = {
  }
}

export class GetSnapshotsRequest extends jspb.Message {
  getReportId(): string;
  setReportId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetSnapshotsRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetSnapshotsRequest): GetSnapshotsRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetSnapshotsRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetSnapshotsRequest;
  static deserializeBinaryFromReader(message: GetSnapshotsRequest, reader: jspb.BinaryReader): GetSnapshotsRequest;
}

export namespace GetSnapshotsRequest {
  export type AsObject = {
    reportId: string,
  }
}

export class ReportSnapshot extends jspb.Message {
  getVersionId(): string;
  setVersionId(value: string): void;

  getReportId(): string;
  setReportId(value: string): void;

  getAuthorEmail(): string;
  setAuthorEmail(value: string): void;

  getCreatedAt(): string;
  setCreatedAt(value: string): void;

  getTriggerType(): ReportSnapshot.TriggerTypeMap[keyof ReportSnapshot.TriggerTypeMap];
  setTriggerType(value: ReportSnapshot.TriggerTypeMap[keyof ReportSnapshot.TriggerTypeMap]): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ReportSnapshot.AsObject;
  static toObject(includeInstance: boolean, msg: ReportSnapshot): ReportSnapshot.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ReportSnapshot, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ReportSnapshot;
  static deserializeBinaryFromReader(message: ReportSnapshot, reader: jspb.BinaryReader): ReportSnapshot;
}

export namespace ReportSnapshot {
  export type AsObject = {
    versionId: string,
    reportId: string,
    authorEmail: string,
    createdAt: string,
    triggerType: ReportSnapshot.TriggerTypeMap[keyof ReportSnapshot.TriggerTypeMap],
  }

  export interface TriggerTypeMap {
    TRIGGER_TYPE_UNSPECIFIED: 0;
    TRIGGER_TYPE_QUERY_CHANGE: 1;
    TRIGGER_TYPE_REPORT_CHANGE: 2;
    TRIGGER_TYPE_SNAPSHOT_RESTORE: 3;
    TRIGGER_TYPE_DATASET_CHANGE: 4;
  }

  export const TriggerType: TriggerTypeMap;
}

export class GetSnapshotsResponse extends jspb.Message {
  clearReportSnapshotsList(): void;
  getReportSnapshotsList(): Array<ReportSnapshot>;
  setReportSnapshotsList(value: Array<ReportSnapshot>): void;
  addReportSnapshots(value?: ReportSnapshot, index?: number): ReportSnapshot;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetSnapshotsResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetSnapshotsResponse): GetSnapshotsResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetSnapshotsResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetSnapshotsResponse;
  static deserializeBinaryFromReader(message: GetSnapshotsResponse, reader: jspb.BinaryReader): GetSnapshotsResponse;
}

export namespace GetSnapshotsResponse {
  export type AsObject = {
    reportSnapshotsList: Array<ReportSnapshot.AsObject>,
  }
}

export class TrackEventRequest extends jspb.Message {
  getEventName(): string;
  setEventName(value: string): void;

  getEventDataJson(): string;
  setEventDataJson(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TrackEventRequest.AsObject;
  static toObject(includeInstance: boolean, msg: TrackEventRequest): TrackEventRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: TrackEventRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TrackEventRequest;
  static deserializeBinaryFromReader(message: TrackEventRequest, reader: jspb.BinaryReader): TrackEventRequest;
}

export namespace TrackEventRequest {
  export type AsObject = {
    eventName: string,
    eventDataJson: string,
  }
}

export class TrackEventResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TrackEventResponse.AsObject;
  static toObject(includeInstance: boolean, msg: TrackEventResponse): TrackEventResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: TrackEventResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TrackEventResponse;
  static deserializeBinaryFromReader(message: TrackEventResponse, reader: jspb.BinaryReader): TrackEventResponse;
}

export namespace TrackEventResponse {
  export type AsObject = {
  }
}

export class SetTrackViewersRequest extends jspb.Message {
  getReportId(): string;
  setReportId(value: string): void;

  getTrackViewers(): boolean;
  setTrackViewers(value: boolean): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): SetTrackViewersRequest.AsObject;
  static toObject(includeInstance: boolean, msg: SetTrackViewersRequest): SetTrackViewersRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: SetTrackViewersRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): SetTrackViewersRequest;
  static deserializeBinaryFromReader(message: SetTrackViewersRequest, reader: jspb.BinaryReader): SetTrackViewersRequest;
}

export namespace SetTrackViewersRequest {
  export type AsObject = {
    reportId: string,
    trackViewers: boolean,
  }
}

export class SetTrackViewersResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): SetTrackViewersResponse.AsObject;
  static toObject(includeInstance: boolean, msg: SetTrackViewersResponse): SetTrackViewersResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: SetTrackViewersResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): SetTrackViewersResponse;
  static deserializeBinaryFromReader(message: SetTrackViewersResponse, reader: jspb.BinaryReader): SetTrackViewersResponse;
}

export namespace SetTrackViewersResponse {
  export type AsObject = {
  }
}

export class GetWherobotsConnectionHintRequest extends jspb.Message {
  getWherobotsHost(): string;
  setWherobotsHost(value: string): void;

  hasWherobotsKey(): boolean;
  clearWherobotsKey(): void;
  getWherobotsKey(): Secret | undefined;
  setWherobotsKey(value?: Secret): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetWherobotsConnectionHintRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetWherobotsConnectionHintRequest): GetWherobotsConnectionHintRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetWherobotsConnectionHintRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetWherobotsConnectionHintRequest;
  static deserializeBinaryFromReader(message: GetWherobotsConnectionHintRequest, reader: jspb.BinaryReader): GetWherobotsConnectionHintRequest;
}

export namespace GetWherobotsConnectionHintRequest {
  export type AsObject = {
    wherobotsHost: string,
    wherobotsKey?: Secret.AsObject,
  }
}

export class GetWherobotsConnectionHintResponse extends jspb.Message {
  getHintJson(): string;
  setHintJson(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetWherobotsConnectionHintResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetWherobotsConnectionHintResponse): GetWherobotsConnectionHintResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetWherobotsConnectionHintResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetWherobotsConnectionHintResponse;
  static deserializeBinaryFromReader(message: GetWherobotsConnectionHintResponse, reader: jspb.BinaryReader): GetWherobotsConnectionHintResponse;
}

export namespace GetWherobotsConnectionHintResponse {
  export type AsObject = {
    hintJson: string,
  }
}

export class SetAutoRefreshIntervalSecondsRequest extends jspb.Message {
  getReportId(): string;
  setReportId(value: string): void;

  getAutoRefreshIntervalSeconds(): number;
  setAutoRefreshIntervalSeconds(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): SetAutoRefreshIntervalSecondsRequest.AsObject;
  static toObject(includeInstance: boolean, msg: SetAutoRefreshIntervalSecondsRequest): SetAutoRefreshIntervalSecondsRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: SetAutoRefreshIntervalSecondsRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): SetAutoRefreshIntervalSecondsRequest;
  static deserializeBinaryFromReader(message: SetAutoRefreshIntervalSecondsRequest, reader: jspb.BinaryReader): SetAutoRefreshIntervalSecondsRequest;
}

export namespace SetAutoRefreshIntervalSecondsRequest {
  export type AsObject = {
    reportId: string,
    autoRefreshIntervalSeconds: number,
  }
}

export class SetAutoRefreshIntervalSecondsResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): SetAutoRefreshIntervalSecondsResponse.AsObject;
  static toObject(includeInstance: boolean, msg: SetAutoRefreshIntervalSecondsResponse): SetAutoRefreshIntervalSecondsResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: SetAutoRefreshIntervalSecondsResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): SetAutoRefreshIntervalSecondsResponse;
  static deserializeBinaryFromReader(message: SetAutoRefreshIntervalSecondsResponse, reader: jspb.BinaryReader): SetAutoRefreshIntervalSecondsResponse;
}

export namespace SetAutoRefreshIntervalSecondsResponse {
  export type AsObject = {
  }
}

export class AddReportDirectAccessRequest extends jspb.Message {
  getReportId(): string;
  setReportId(value: string): void;

  clearEmailsList(): void;
  getEmailsList(): Array<string>;
  setEmailsList(value: Array<string>): void;
  addEmails(value: string, index?: number): string;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AddReportDirectAccessRequest.AsObject;
  static toObject(includeInstance: boolean, msg: AddReportDirectAccessRequest): AddReportDirectAccessRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: AddReportDirectAccessRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AddReportDirectAccessRequest;
  static deserializeBinaryFromReader(message: AddReportDirectAccessRequest, reader: jspb.BinaryReader): AddReportDirectAccessRequest;
}

export namespace AddReportDirectAccessRequest {
  export type AsObject = {
    reportId: string,
    emailsList: Array<string>,
  }
}

export class AddReportDirectAccessResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AddReportDirectAccessResponse.AsObject;
  static toObject(includeInstance: boolean, msg: AddReportDirectAccessResponse): AddReportDirectAccessResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: AddReportDirectAccessResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AddReportDirectAccessResponse;
  static deserializeBinaryFromReader(message: AddReportDirectAccessResponse, reader: jspb.BinaryReader): AddReportDirectAccessResponse;
}

export namespace AddReportDirectAccessResponse {
  export type AsObject = {
  }
}

export class GetReportAnalyticsRequest extends jspb.Message {
  getReportId(): string;
  setReportId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetReportAnalyticsRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetReportAnalyticsRequest): GetReportAnalyticsRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetReportAnalyticsRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetReportAnalyticsRequest;
  static deserializeBinaryFromReader(message: GetReportAnalyticsRequest, reader: jspb.BinaryReader): GetReportAnalyticsRequest;
}

export namespace GetReportAnalyticsRequest {
  export type AsObject = {
    reportId: string,
  }
}

export class GetReportAnalyticsResponse extends jspb.Message {
  hasAnalytics(): boolean;
  clearAnalytics(): void;
  getAnalytics(): ReportAnalytics | undefined;
  setAnalytics(value?: ReportAnalytics): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetReportAnalyticsResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetReportAnalyticsResponse): GetReportAnalyticsResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetReportAnalyticsResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetReportAnalyticsResponse;
  static deserializeBinaryFromReader(message: GetReportAnalyticsResponse, reader: jspb.BinaryReader): GetReportAnalyticsResponse;
}

export namespace GetReportAnalyticsResponse {
  export type AsObject = {
    analytics?: ReportAnalytics.AsObject,
  }
}

export class AddReadmeRequest extends jspb.Message {
  getReportId(): string;
  setReportId(value: string): void;

  getMarkdown(): string;
  setMarkdown(value: string): void;

  getFromDatasetId(): string;
  setFromDatasetId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AddReadmeRequest.AsObject;
  static toObject(includeInstance: boolean, msg: AddReadmeRequest): AddReadmeRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: AddReadmeRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AddReadmeRequest;
  static deserializeBinaryFromReader(message: AddReadmeRequest, reader: jspb.BinaryReader): AddReadmeRequest;
}

export namespace AddReadmeRequest {
  export type AsObject = {
    reportId: string,
    markdown: string,
    fromDatasetId: string,
  }
}

export class AddReadmeResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AddReadmeResponse.AsObject;
  static toObject(includeInstance: boolean, msg: AddReadmeResponse): AddReadmeResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: AddReadmeResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AddReadmeResponse;
  static deserializeBinaryFromReader(message: AddReadmeResponse, reader: jspb.BinaryReader): AddReadmeResponse;
}

export namespace AddReadmeResponse {
  export type AsObject = {
  }
}

export class RemoveReadmeRequest extends jspb.Message {
  getReportId(): string;
  setReportId(value: string): void;

  hasExpectedVersionId(): boolean;
  clearExpectedVersionId(): void;
  getExpectedVersionId(): string;
  setExpectedVersionId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RemoveReadmeRequest.AsObject;
  static toObject(includeInstance: boolean, msg: RemoveReadmeRequest): RemoveReadmeRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: RemoveReadmeRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RemoveReadmeRequest;
  static deserializeBinaryFromReader(message: RemoveReadmeRequest, reader: jspb.BinaryReader): RemoveReadmeRequest;
}

export namespace RemoveReadmeRequest {
  export type AsObject = {
    reportId: string,
    expectedVersionId: string,
  }
}

export class RemoveReadmeResponse extends jspb.Message {
  getVersionId(): string;
  setVersionId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RemoveReadmeResponse.AsObject;
  static toObject(includeInstance: boolean, msg: RemoveReadmeResponse): RemoveReadmeResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: RemoveReadmeResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RemoveReadmeResponse;
  static deserializeBinaryFromReader(message: RemoveReadmeResponse, reader: jspb.BinaryReader): RemoveReadmeResponse;
}

export namespace RemoveReadmeResponse {
  export type AsObject = {
    versionId: string,
  }
}

export class AllowExportDatasetsRequest extends jspb.Message {
  getReportId(): string;
  setReportId(value: string): void;

  getAllowExport(): boolean;
  setAllowExport(value: boolean): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AllowExportDatasetsRequest.AsObject;
  static toObject(includeInstance: boolean, msg: AllowExportDatasetsRequest): AllowExportDatasetsRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: AllowExportDatasetsRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AllowExportDatasetsRequest;
  static deserializeBinaryFromReader(message: AllowExportDatasetsRequest, reader: jspb.BinaryReader): AllowExportDatasetsRequest;
}

export namespace AllowExportDatasetsRequest {
  export type AsObject = {
    reportId: string,
    allowExport: boolean,
  }
}

export class AllowExportDatasetsResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AllowExportDatasetsResponse.AsObject;
  static toObject(includeInstance: boolean, msg: AllowExportDatasetsResponse): AllowExportDatasetsResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: AllowExportDatasetsResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AllowExportDatasetsResponse;
  static deserializeBinaryFromReader(message: AllowExportDatasetsResponse, reader: jspb.BinaryReader): AllowExportDatasetsResponse;
}

export namespace AllowExportDatasetsResponse {
  export type AsObject = {
  }
}

export class CancelJobRequest extends jspb.Message {
  getJobId(): string;
  setJobId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CancelJobRequest.AsObject;
  static toObject(includeInstance: boolean, msg: CancelJobRequest): CancelJobRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CancelJobRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CancelJobRequest;
  static deserializeBinaryFromReader(message: CancelJobRequest, reader: jspb.BinaryReader): CancelJobRequest;
}

export namespace CancelJobRequest {
  export type AsObject = {
    jobId: string,
  }
}

export class CancelJobResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CancelJobResponse.AsObject;
  static toObject(includeInstance: boolean, msg: CancelJobResponse): CancelJobResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CancelJobResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CancelJobResponse;
  static deserializeBinaryFromReader(message: CancelJobResponse, reader: jspb.BinaryReader): CancelJobResponse;
}

export namespace CancelJobResponse {
  export type AsObject = {
  }
}

export class CheckJobStatusRequest extends jspb.Message {
  getJobId(): string;
  setJobId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CheckJobStatusRequest.AsObject;
  static toObject(includeInstance: boolean, msg: CheckJobStatusRequest): CheckJobStatusRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CheckJobStatusRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CheckJobStatusRequest;
  static deserializeBinaryFromReader(message: CheckJobStatusRequest, reader: jspb.BinaryReader): CheckJobStatusRequest;
}

export namespace CheckJobStatusRequest {
  export type AsObject = {
    jobId: string,
  }
}

export class CheckJobStatusResponse extends jspb.Message {
  hasQueryJob(): boolean;
  clearQueryJob(): void;
  getQueryJob(): QueryJob | undefined;
  setQueryJob(value?: QueryJob): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CheckJobStatusResponse.AsObject;
  static toObject(includeInstance: boolean, msg: CheckJobStatusResponse): CheckJobStatusResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CheckJobStatusResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CheckJobStatusResponse;
  static deserializeBinaryFromReader(message: CheckJobStatusResponse, reader: jspb.BinaryReader): CheckJobStatusResponse;
}

export namespace CheckJobStatusResponse {
  export type AsObject = {
    queryJob?: QueryJob.AsObject,
  }
}

export class PublishReportRequest extends jspb.Message {
  getReportId(): string;
  setReportId(value: string): void;

  getPublish(): boolean;
  setPublish(value: boolean): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PublishReportRequest.AsObject;
  static toObject(includeInstance: boolean, msg: PublishReportRequest): PublishReportRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: PublishReportRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PublishReportRequest;
  static deserializeBinaryFromReader(message: PublishReportRequest, reader: jspb.BinaryReader): PublishReportRequest;
}

export namespace PublishReportRequest {
  export type AsObject = {
    reportId: string,
    publish: boolean,
  }
}

export class PublishReportResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PublishReportResponse.AsObject;
  static toObject(includeInstance: boolean, msg: PublishReportResponse): PublishReportResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: PublishReportResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PublishReportResponse;
  static deserializeBinaryFromReader(message: PublishReportResponse, reader: jspb.BinaryReader): PublishReportResponse;
}

export namespace PublishReportResponse {
  export type AsObject = {
  }
}

export class GetStripePortalSessionRequest extends jspb.Message {
  getUiUrl(): string;
  setUiUrl(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetStripePortalSessionRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetStripePortalSessionRequest): GetStripePortalSessionRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetStripePortalSessionRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetStripePortalSessionRequest;
  static deserializeBinaryFromReader(message: GetStripePortalSessionRequest, reader: jspb.BinaryReader): GetStripePortalSessionRequest;
}

export namespace GetStripePortalSessionRequest {
  export type AsObject = {
    uiUrl: string,
  }
}

export class GetStripePortalSessionResponse extends jspb.Message {
  getUrl(): string;
  setUrl(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetStripePortalSessionResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetStripePortalSessionResponse): GetStripePortalSessionResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetStripePortalSessionResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetStripePortalSessionResponse;
  static deserializeBinaryFromReader(message: GetStripePortalSessionResponse, reader: jspb.BinaryReader): GetStripePortalSessionResponse;
}

export namespace GetStripePortalSessionResponse {
  export type AsObject = {
    url: string,
  }
}

export class UpdateWorkspaceUserRequest extends jspb.Message {
  getEmail(): string;
  setEmail(value: string): void;

  getUserUpdateType(): UpdateWorkspaceUserRequest.UserUpdateTypeMap[keyof UpdateWorkspaceUserRequest.UserUpdateTypeMap];
  setUserUpdateType(value: UpdateWorkspaceUserRequest.UserUpdateTypeMap[keyof UpdateWorkspaceUserRequest.UserUpdateTypeMap]): void;

  getRole(): UserRoleMap[keyof UserRoleMap];
  setRole(value: UserRoleMap[keyof UserRoleMap]): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpdateWorkspaceUserRequest.AsObject;
  static toObject(includeInstance: boolean, msg: UpdateWorkspaceUserRequest): UpdateWorkspaceUserRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: UpdateWorkspaceUserRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpdateWorkspaceUserRequest;
  static deserializeBinaryFromReader(message: UpdateWorkspaceUserRequest, reader: jspb.BinaryReader): UpdateWorkspaceUserRequest;
}

export namespace UpdateWorkspaceUserRequest {
  export type AsObject = {
    email: string,
    userUpdateType: UpdateWorkspaceUserRequest.UserUpdateTypeMap[keyof UpdateWorkspaceUserRequest.UserUpdateTypeMap],
    role: UserRoleMap[keyof UserRoleMap],
  }

  export interface UserUpdateTypeMap {
    USER_UPDATE_TYPE_UNSPECIFIED: 0;
    USER_UPDATE_TYPE_ADD: 1;
    USER_UPDATE_TYPE_REMOVE: 2;
    USER_UPDATE_TYPE_UPDATE: 3;
  }

  export const UserUpdateType: UserUpdateTypeMap;
}

export class UpdateWorkspaceUserResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpdateWorkspaceUserResponse.AsObject;
  static toObject(includeInstance: boolean, msg: UpdateWorkspaceUserResponse): UpdateWorkspaceUserResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: UpdateWorkspaceUserResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpdateWorkspaceUserResponse;
  static deserializeBinaryFromReader(message: UpdateWorkspaceUserResponse, reader: jspb.BinaryReader): UpdateWorkspaceUserResponse;
}

export namespace UpdateWorkspaceUserResponse {
  export type AsObject = {
  }
}

export class GetWorkspaceRequest extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetWorkspaceRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetWorkspaceRequest): GetWorkspaceRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetWorkspaceRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetWorkspaceRequest;
  static deserializeBinaryFromReader(message: GetWorkspaceRequest, reader: jspb.BinaryReader): GetWorkspaceRequest;
}

export namespace GetWorkspaceRequest {
  export type AsObject = {
  }
}

export class GetWorkspaceResponse extends jspb.Message {
  hasWorkspace(): boolean;
  clearWorkspace(): void;
  getWorkspace(): Workspace | undefined;
  setWorkspace(value?: Workspace): void;

  hasSubscription(): boolean;
  clearSubscription(): void;
  getSubscription(): Subscription | undefined;
  setSubscription(value?: Subscription): void;

  clearUsersList(): void;
  getUsersList(): Array<User>;
  setUsersList(value: Array<User>): void;
  addUsers(value?: User, index?: number): User;

  clearInvitesList(): void;
  getInvitesList(): Array<WorkspaceInvite>;
  setInvitesList(value: Array<WorkspaceInvite>): void;
  addInvites(value?: WorkspaceInvite, index?: number): WorkspaceInvite;

  getAddedUsersCount(): number;
  setAddedUsersCount(value: number): void;

  getReadOnly(): boolean;
  setReadOnly(value: boolean): void;

  getReadOnlyReason(): GetWorkspaceResponse.ReadOnlyReasonMap[keyof GetWorkspaceResponse.ReadOnlyReasonMap];
  setReadOnlyReason(value: GetWorkspaceResponse.ReadOnlyReasonMap[keyof GetWorkspaceResponse.ReadOnlyReasonMap]): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetWorkspaceResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetWorkspaceResponse): GetWorkspaceResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetWorkspaceResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetWorkspaceResponse;
  static deserializeBinaryFromReader(message: GetWorkspaceResponse, reader: jspb.BinaryReader): GetWorkspaceResponse;
}

export namespace GetWorkspaceResponse {
  export type AsObject = {
    workspace?: Workspace.AsObject,
    subscription?: Subscription.AsObject,
    usersList: Array<User.AsObject>,
    invitesList: Array<WorkspaceInvite.AsObject>,
    addedUsersCount: number,
    readOnly: boolean,
    readOnlyReason: GetWorkspaceResponse.ReadOnlyReasonMap[keyof GetWorkspaceResponse.ReadOnlyReasonMap],
  }

  export interface ReadOnlyReasonMap {
    READ_ONLY_REASON_UNSPECIFIED: 0;
    READ_ONLY_REASON_SUBSCRIPTION_EXPIRED: 1;
    READ_ONLY_REASON_LICENSE_KEY_EXPIRED: 2;
    READ_ONLY_REASON_TRIAL_NOT_STARTED: 3;
  }

  export const ReadOnlyReason: ReadOnlyReasonMap;
}

export class CreateWorkspaceRequest extends jspb.Message {
  getWorkspaceName(): string;
  setWorkspaceName(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateWorkspaceRequest.AsObject;
  static toObject(includeInstance: boolean, msg: CreateWorkspaceRequest): CreateWorkspaceRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CreateWorkspaceRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateWorkspaceRequest;
  static deserializeBinaryFromReader(message: CreateWorkspaceRequest, reader: jspb.BinaryReader): CreateWorkspaceRequest;
}

export namespace CreateWorkspaceRequest {
  export type AsObject = {
    workspaceName: string,
  }
}

export class CreateWorkspaceResponse extends jspb.Message {
  getWorkspaceId(): string;
  setWorkspaceId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateWorkspaceResponse.AsObject;
  static toObject(includeInstance: boolean, msg: CreateWorkspaceResponse): CreateWorkspaceResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CreateWorkspaceResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateWorkspaceResponse;
  static deserializeBinaryFromReader(message: CreateWorkspaceResponse, reader: jspb.BinaryReader): CreateWorkspaceResponse;
}

export namespace CreateWorkspaceResponse {
  export type AsObject = {
    workspaceId: string,
  }
}

export class UpdateWorkspaceRequest extends jspb.Message {
  getWorkspaceName(): string;
  setWorkspaceName(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpdateWorkspaceRequest.AsObject;
  static toObject(includeInstance: boolean, msg: UpdateWorkspaceRequest): UpdateWorkspaceRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: UpdateWorkspaceRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpdateWorkspaceRequest;
  static deserializeBinaryFromReader(message: UpdateWorkspaceRequest, reader: jspb.BinaryReader): UpdateWorkspaceRequest;
}

export namespace UpdateWorkspaceRequest {
  export type AsObject = {
    workspaceName: string,
  }
}

export class UpdateWorkspaceResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpdateWorkspaceResponse.AsObject;
  static toObject(includeInstance: boolean, msg: UpdateWorkspaceResponse): UpdateWorkspaceResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: UpdateWorkspaceResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpdateWorkspaceResponse;
  static deserializeBinaryFromReader(message: UpdateWorkspaceResponse, reader: jspb.BinaryReader): UpdateWorkspaceResponse;
}

export namespace UpdateWorkspaceResponse {
  export type AsObject = {
  }
}

export class RespondToInviteRequest extends jspb.Message {
  getInviteId(): string;
  setInviteId(value: string): void;

  getAccept(): boolean;
  setAccept(value: boolean): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RespondToInviteRequest.AsObject;
  static toObject(includeInstance: boolean, msg: RespondToInviteRequest): RespondToInviteRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: RespondToInviteRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RespondToInviteRequest;
  static deserializeBinaryFromReader(message: RespondToInviteRequest, reader: jspb.BinaryReader): RespondToInviteRequest;
}

export namespace RespondToInviteRequest {
  export type AsObject = {
    inviteId: string,
    accept: boolean,
  }
}

export class RespondToInviteResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RespondToInviteResponse.AsObject;
  static toObject(includeInstance: boolean, msg: RespondToInviteResponse): RespondToInviteResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: RespondToInviteResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RespondToInviteResponse;
  static deserializeBinaryFromReader(message: RespondToInviteResponse, reader: jspb.BinaryReader): RespondToInviteResponse;
}

export namespace RespondToInviteResponse {
  export type AsObject = {
  }
}

export class GetInvitesRequest extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetInvitesRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetInvitesRequest): GetInvitesRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetInvitesRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetInvitesRequest;
  static deserializeBinaryFromReader(message: GetInvitesRequest, reader: jspb.BinaryReader): GetInvitesRequest;
}

export namespace GetInvitesRequest {
  export type AsObject = {
  }
}

export class WorkspaceInvite extends jspb.Message {
  getWorkspaceId(): string;
  setWorkspaceId(value: string): void;

  getInviteId(): string;
  setInviteId(value: string): void;

  getInviterEmail(): string;
  setInviterEmail(value: string): void;

  getWorkspaceName(): string;
  setWorkspaceName(value: string): void;

  getCreatedAt(): number;
  setCreatedAt(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): WorkspaceInvite.AsObject;
  static toObject(includeInstance: boolean, msg: WorkspaceInvite): WorkspaceInvite.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: WorkspaceInvite, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): WorkspaceInvite;
  static deserializeBinaryFromReader(message: WorkspaceInvite, reader: jspb.BinaryReader): WorkspaceInvite;
}

export namespace WorkspaceInvite {
  export type AsObject = {
    workspaceId: string,
    inviteId: string,
    inviterEmail: string,
    workspaceName: string,
    createdAt: number,
  }
}

export class GetInvitesResponse extends jspb.Message {
  clearInvitesList(): void;
  getInvitesList(): Array<WorkspaceInvite>;
  setInvitesList(value: Array<WorkspaceInvite>): void;
  addInvites(value?: WorkspaceInvite, index?: number): WorkspaceInvite;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetInvitesResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetInvitesResponse): GetInvitesResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetInvitesResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetInvitesResponse;
  static deserializeBinaryFromReader(message: GetInvitesResponse, reader: jspb.BinaryReader): GetInvitesResponse;
}

export namespace GetInvitesResponse {
  export type AsObject = {
    invitesList: Array<WorkspaceInvite.AsObject>,
  }
}

export class User extends jspb.Message {
  getEmail(): string;
  setEmail(value: string): void;

  getUpdatedAt(): number;
  setUpdatedAt(value: number): void;

  getStatus(): UserStatusMap[keyof UserStatusMap];
  setStatus(value: UserStatusMap[keyof UserStatusMap]): void;

  getInviteId(): string;
  setInviteId(value: string): void;

  getRole(): UserRoleMap[keyof UserRoleMap];
  setRole(value: UserRoleMap[keyof UserRoleMap]): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): User.AsObject;
  static toObject(includeInstance: boolean, msg: User): User.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: User, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): User;
  static deserializeBinaryFromReader(message: User, reader: jspb.BinaryReader): User;
}

export namespace User {
  export type AsObject = {
    email: string,
    updatedAt: number,
    status: UserStatusMap[keyof UserStatusMap],
    inviteId: string,
    role: UserRoleMap[keyof UserRoleMap],
  }
}

export class GetGcpProjectListRequest extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetGcpProjectListRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetGcpProjectListRequest): GetGcpProjectListRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetGcpProjectListRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetGcpProjectListRequest;
  static deserializeBinaryFromReader(message: GetGcpProjectListRequest, reader: jspb.BinaryReader): GetGcpProjectListRequest;
}

export namespace GetGcpProjectListRequest {
  export type AsObject = {
  }
}

export class GetGcpProjectListResponse extends jspb.Message {
  clearProjectsList(): void;
  getProjectsList(): Array<string>;
  setProjectsList(value: Array<string>): void;
  addProjects(value: string, index?: number): string;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetGcpProjectListResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetGcpProjectListResponse): GetGcpProjectListResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetGcpProjectListResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetGcpProjectListResponse;
  static deserializeBinaryFromReader(message: GetGcpProjectListResponse, reader: jspb.BinaryReader): GetGcpProjectListResponse;
}

export namespace GetGcpProjectListResponse {
  export type AsObject = {
    projectsList: Array<string>,
  }
}

export class SetDefaultConnectionRequest extends jspb.Message {
  getConnectionId(): string;
  setConnectionId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): SetDefaultConnectionRequest.AsObject;
  static toObject(includeInstance: boolean, msg: SetDefaultConnectionRequest): SetDefaultConnectionRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: SetDefaultConnectionRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): SetDefaultConnectionRequest;
  static deserializeBinaryFromReader(message: SetDefaultConnectionRequest, reader: jspb.BinaryReader): SetDefaultConnectionRequest;
}

export namespace SetDefaultConnectionRequest {
  export type AsObject = {
    connectionId: string,
  }
}

export class SetDefaultConnectionResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): SetDefaultConnectionResponse.AsObject;
  static toObject(includeInstance: boolean, msg: SetDefaultConnectionResponse): SetDefaultConnectionResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: SetDefaultConnectionResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): SetDefaultConnectionResponse;
  static deserializeBinaryFromReader(message: SetDefaultConnectionResponse, reader: jspb.BinaryReader): SetDefaultConnectionResponse;
}

export namespace SetDefaultConnectionResponse {
  export type AsObject = {
  }
}

export class RunAllQueriesRequest extends jspb.Message {
  getReportId(): string;
  setReportId(value: string): void;

  clearQueryParamsList(): void;
  getQueryParamsList(): Array<QueryParam>;
  setQueryParamsList(value: Array<QueryParam>): void;
  addQueryParams(value?: QueryParam, index?: number): QueryParam;

  getQueryParamsValues(): string;
  setQueryParamsValues(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RunAllQueriesRequest.AsObject;
  static toObject(includeInstance: boolean, msg: RunAllQueriesRequest): RunAllQueriesRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: RunAllQueriesRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RunAllQueriesRequest;
  static deserializeBinaryFromReader(message: RunAllQueriesRequest, reader: jspb.BinaryReader): RunAllQueriesRequest;
}

export namespace RunAllQueriesRequest {
  export type AsObject = {
    reportId: string,
    queryParamsList: Array<QueryParam.AsObject>,
    queryParamsValues: string,
  }
}

export class RunAllQueriesResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RunAllQueriesResponse.AsObject;
  static toObject(includeInstance: boolean, msg: RunAllQueriesResponse): RunAllQueriesResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: RunAllQueriesResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RunAllQueriesResponse;
  static deserializeBinaryFromReader(message: RunAllQueriesResponse, reader: jspb.BinaryReader): RunAllQueriesResponse;
}

export namespace RunAllQueriesResponse {
  export type AsObject = {
  }
}

export class Workspace extends jspb.Message {
  getId(): string;
  setId(value: string): void;

  getName(): string;
  setName(value: string): void;

  getRole(): UserRoleMap[keyof UserRoleMap];
  setRole(value: UserRoleMap[keyof UserRoleMap]): void;

  getPlanType(): PlanTypeMap[keyof PlanTypeMap];
  setPlanType(value: PlanTypeMap[keyof PlanTypeMap]): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Workspace.AsObject;
  static toObject(includeInstance: boolean, msg: Workspace): Workspace.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: Workspace, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Workspace;
  static deserializeBinaryFromReader(message: Workspace, reader: jspb.BinaryReader): Workspace;
}

export namespace Workspace {
  export type AsObject = {
    id: string,
    name: string,
    role: UserRoleMap[keyof UserRoleMap],
    planType: PlanTypeMap[keyof PlanTypeMap],
  }
}

export class Subscription extends jspb.Message {
  getPlanType(): PlanTypeMap[keyof PlanTypeMap];
  setPlanType(value: PlanTypeMap[keyof PlanTypeMap]): void;

  getUpdatedAt(): number;
  setUpdatedAt(value: number): void;

  getCustomerId(): string;
  setCustomerId(value: string): void;

  getStripeSubscriptionId(): string;
  setStripeSubscriptionId(value: string): void;

  getStripeCustomerEmail(): string;
  setStripeCustomerEmail(value: string): void;

  getCancelAt(): number;
  setCancelAt(value: number): void;

  getItemId(): string;
  setItemId(value: string): void;

  getExpired(): boolean;
  setExpired(value: boolean): void;

  getRevision(): string;
  setRevision(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Subscription.AsObject;
  static toObject(includeInstance: boolean, msg: Subscription): Subscription.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: Subscription, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Subscription;
  static deserializeBinaryFromReader(message: Subscription, reader: jspb.BinaryReader): Subscription;
}

export namespace Subscription {
  export type AsObject = {
    planType: PlanTypeMap[keyof PlanTypeMap],
    updatedAt: number,
    customerId: string,
    stripeSubscriptionId: string,
    stripeCustomerEmail: string,
    cancelAt: number,
    itemId: string,
    expired: boolean,
    revision: string,
  }
}

export class CreateSubscriptionRequest extends jspb.Message {
  getPlanType(): PlanTypeMap[keyof PlanTypeMap];
  setPlanType(value: PlanTypeMap[keyof PlanTypeMap]): void;

  getUiUrl(): string;
  setUiUrl(value: string): void;

  getRevision(): string;
  setRevision(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateSubscriptionRequest.AsObject;
  static toObject(includeInstance: boolean, msg: CreateSubscriptionRequest): CreateSubscriptionRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CreateSubscriptionRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateSubscriptionRequest;
  static deserializeBinaryFromReader(message: CreateSubscriptionRequest, reader: jspb.BinaryReader): CreateSubscriptionRequest;
}

export namespace CreateSubscriptionRequest {
  export type AsObject = {
    planType: PlanTypeMap[keyof PlanTypeMap],
    uiUrl: string,
    revision: string,
  }
}

export class CreateSubscriptionResponse extends jspb.Message {
  getRedirectUrl(): string;
  setRedirectUrl(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateSubscriptionResponse.AsObject;
  static toObject(includeInstance: boolean, msg: CreateSubscriptionResponse): CreateSubscriptionResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CreateSubscriptionResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateSubscriptionResponse;
  static deserializeBinaryFromReader(message: CreateSubscriptionResponse, reader: jspb.BinaryReader): CreateSubscriptionResponse;
}

export namespace CreateSubscriptionResponse {
  export type AsObject = {
    redirectUrl: string,
  }
}

export class GetConnectionListRequest extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetConnectionListRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetConnectionListRequest): GetConnectionListRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetConnectionListRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetConnectionListRequest;
  static deserializeBinaryFromReader(message: GetConnectionListRequest, reader: jspb.BinaryReader): GetConnectionListRequest;
}

export namespace GetConnectionListRequest {
  export type AsObject = {
  }
}

export class GetConnectionListResponse extends jspb.Message {
  clearConnectionsList(): void;
  getConnectionsList(): Array<Connection>;
  setConnectionsList(value: Array<Connection>): void;
  addConnections(value?: Connection, index?: number): Connection;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetConnectionListResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetConnectionListResponse): GetConnectionListResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetConnectionListResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetConnectionListResponse;
  static deserializeBinaryFromReader(message: GetConnectionListResponse, reader: jspb.BinaryReader): GetConnectionListResponse;
}

export namespace GetConnectionListResponse {
  export type AsObject = {
    connectionsList: Array<Connection.AsObject>,
  }
}

export class GetUserStreamRequest extends jspb.Message {
  hasStreamOptions(): boolean;
  clearStreamOptions(): void;
  getStreamOptions(): StreamOptions | undefined;
  setStreamOptions(value?: StreamOptions): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetUserStreamRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetUserStreamRequest): GetUserStreamRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetUserStreamRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetUserStreamRequest;
  static deserializeBinaryFromReader(message: GetUserStreamRequest, reader: jspb.BinaryReader): GetUserStreamRequest;
}

export namespace GetUserStreamRequest {
  export type AsObject = {
    streamOptions?: StreamOptions.AsObject,
  }
}

export class GetUserStreamResponse extends jspb.Message {
  hasStreamOptions(): boolean;
  clearStreamOptions(): void;
  getStreamOptions(): StreamOptions | undefined;
  setStreamOptions(value?: StreamOptions): void;

  getConnectionUpdate(): number;
  setConnectionUpdate(value: number): void;

  getEmail(): string;
  setEmail(value: string): void;

  getWorkspaceId(): string;
  setWorkspaceId(value: string): void;

  getPlanType(): PlanTypeMap[keyof PlanTypeMap];
  setPlanType(value: PlanTypeMap[keyof PlanTypeMap]): void;

  getWorkspaceUpdate(): number;
  setWorkspaceUpdate(value: number): void;

  getRole(): UserRoleMap[keyof UserRoleMap];
  setRole(value: UserRoleMap[keyof UserRoleMap]): void;

  getIsPlayground(): boolean;
  setIsPlayground(value: boolean): void;

  getIsDefaultWorkspace(): boolean;
  setIsDefaultWorkspace(value: boolean): void;

  clearUserWorkspacesList(): void;
  getUserWorkspacesList(): Array<Workspace>;
  setUserWorkspacesList(value: Array<Workspace>): void;
  addUserWorkspaces(value?: Workspace, index?: number): Workspace;

  getTokenUpdate(): number;
  setTokenUpdate(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetUserStreamResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetUserStreamResponse): GetUserStreamResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetUserStreamResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetUserStreamResponse;
  static deserializeBinaryFromReader(message: GetUserStreamResponse, reader: jspb.BinaryReader): GetUserStreamResponse;
}

export namespace GetUserStreamResponse {
  export type AsObject = {
    streamOptions?: StreamOptions.AsObject,
    connectionUpdate: number,
    email: string,
    workspaceId: string,
    planType: PlanTypeMap[keyof PlanTypeMap],
    workspaceUpdate: number,
    role: UserRoleMap[keyof UserRoleMap],
    isPlayground: boolean,
    isDefaultWorkspace: boolean,
    userWorkspacesList: Array<Workspace.AsObject>,
    tokenUpdate: number,
  }
}

export class TestConnectionRequest extends jspb.Message {
  hasConnection(): boolean;
  clearConnection(): void;
  getConnection(): Connection | undefined;
  setConnection(value?: Connection): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TestConnectionRequest.AsObject;
  static toObject(includeInstance: boolean, msg: TestConnectionRequest): TestConnectionRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: TestConnectionRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TestConnectionRequest;
  static deserializeBinaryFromReader(message: TestConnectionRequest, reader: jspb.BinaryReader): TestConnectionRequest;
}

export namespace TestConnectionRequest {
  export type AsObject = {
    connection?: Connection.AsObject,
  }
}

export class TestConnectionResponse extends jspb.Message {
  getSuccess(): boolean;
  setSuccess(value: boolean): void;

  getError(): string;
  setError(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TestConnectionResponse.AsObject;
  static toObject(includeInstance: boolean, msg: TestConnectionResponse): TestConnectionResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: TestConnectionResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TestConnectionResponse;
  static deserializeBinaryFromReader(message: TestConnectionResponse, reader: jspb.BinaryReader): TestConnectionResponse;
}

export namespace TestConnectionResponse {
  export type AsObject = {
    success: boolean,
    error: string,
  }
}

export class ArchiveConnectionRequest extends jspb.Message {
  getConnectionId(): string;
  setConnectionId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ArchiveConnectionRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ArchiveConnectionRequest): ArchiveConnectionRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ArchiveConnectionRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ArchiveConnectionRequest;
  static deserializeBinaryFromReader(message: ArchiveConnectionRequest, reader: jspb.BinaryReader): ArchiveConnectionRequest;
}

export namespace ArchiveConnectionRequest {
  export type AsObject = {
    connectionId: string,
  }
}

export class ArchiveConnectionResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ArchiveConnectionResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ArchiveConnectionResponse): ArchiveConnectionResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ArchiveConnectionResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ArchiveConnectionResponse;
  static deserializeBinaryFromReader(message: ArchiveConnectionResponse, reader: jspb.BinaryReader): ArchiveConnectionResponse;
}

export namespace ArchiveConnectionResponse {
  export type AsObject = {
  }
}

export class UpdateConnectionRequest extends jspb.Message {
  hasConnection(): boolean;
  clearConnection(): void;
  getConnection(): Connection | undefined;
  setConnection(value?: Connection): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpdateConnectionRequest.AsObject;
  static toObject(includeInstance: boolean, msg: UpdateConnectionRequest): UpdateConnectionRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: UpdateConnectionRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpdateConnectionRequest;
  static deserializeBinaryFromReader(message: UpdateConnectionRequest, reader: jspb.BinaryReader): UpdateConnectionRequest;
}

export namespace UpdateConnectionRequest {
  export type AsObject = {
    connection?: Connection.AsObject,
  }
}

export class UpdateConnectionResponse extends jspb.Message {
  hasConnection(): boolean;
  clearConnection(): void;
  getConnection(): Connection | undefined;
  setConnection(value?: Connection): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpdateConnectionResponse.AsObject;
  static toObject(includeInstance: boolean, msg: UpdateConnectionResponse): UpdateConnectionResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: UpdateConnectionResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpdateConnectionResponse;
  static deserializeBinaryFromReader(message: UpdateConnectionResponse, reader: jspb.BinaryReader): UpdateConnectionResponse;
}

export namespace UpdateConnectionResponse {
  export type AsObject = {
    connection?: Connection.AsObject,
  }
}

export class CreateConnectionRequest extends jspb.Message {
  hasConnection(): boolean;
  clearConnection(): void;
  getConnection(): Connection | undefined;
  setConnection(value?: Connection): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateConnectionRequest.AsObject;
  static toObject(includeInstance: boolean, msg: CreateConnectionRequest): CreateConnectionRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CreateConnectionRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateConnectionRequest;
  static deserializeBinaryFromReader(message: CreateConnectionRequest, reader: jspb.BinaryReader): CreateConnectionRequest;
}

export namespace CreateConnectionRequest {
  export type AsObject = {
    connection?: Connection.AsObject,
  }
}

export class CreateConnectionResponse extends jspb.Message {
  hasConnection(): boolean;
  clearConnection(): void;
  getConnection(): Connection | undefined;
  setConnection(value?: Connection): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateConnectionResponse.AsObject;
  static toObject(includeInstance: boolean, msg: CreateConnectionResponse): CreateConnectionResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CreateConnectionResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateConnectionResponse;
  static deserializeBinaryFromReader(message: CreateConnectionResponse, reader: jspb.BinaryReader): CreateConnectionResponse;
}

export namespace CreateConnectionResponse {
  export type AsObject = {
    connection?: Connection.AsObject,
  }
}

export class Connection extends jspb.Message {
  getId(): string;
  setId(value: string): void;

  getConnectionName(): string;
  setConnectionName(value: string): void;

  getBigqueryProjectId(): string;
  setBigqueryProjectId(value: string): void;

  getCloudStorageBucket(): string;
  setCloudStorageBucket(value: string): void;

  getIsDefault(): boolean;
  setIsDefault(value: boolean): void;

  getAuthorEmail(): string;
  setAuthorEmail(value: string): void;

  getCreatedAt(): number;
  setCreatedAt(value: number): void;

  getUpdatedAt(): number;
  setUpdatedAt(value: number): void;

  getDatasetCount(): number;
  setDatasetCount(value: number): void;

  getCanStoreFiles(): boolean;
  setCanStoreFiles(value: boolean): void;

  getConnectionType(): ConnectionTypeMap[keyof ConnectionTypeMap];
  setConnectionType(value: ConnectionTypeMap[keyof ConnectionTypeMap]): void;

  getSnowflakeAccountId(): string;
  setSnowflakeAccountId(value: string): void;

  getSnowflakeUsername(): string;
  setSnowflakeUsername(value: string): void;

  hasSnowflakePassword(): boolean;
  clearSnowflakePassword(): void;
  getSnowflakePassword(): Secret | undefined;
  setSnowflakePassword(value?: Secret): void;

  getSnowflakeWarehouse(): string;
  setSnowflakeWarehouse(value: string): void;

  hasBigqueryKey(): boolean;
  clearBigqueryKey(): void;
  getBigqueryKey(): Secret | undefined;
  setBigqueryKey(value?: Secret): void;

  hasSnowflakeKey(): boolean;
  clearSnowflakeKey(): void;
  getSnowflakeKey(): Secret | undefined;
  setSnowflakeKey(value?: Secret): void;

  getWherobotsHost(): string;
  setWherobotsHost(value: string): void;

  hasWherobotsKey(): boolean;
  clearWherobotsKey(): void;
  getWherobotsKey(): Secret | undefined;
  setWherobotsKey(value?: Secret): void;

  getWherobotsRuntime(): string;
  setWherobotsRuntime(value: string): void;

  getWherobotsRegion(): string;
  setWherobotsRegion(value: string): void;

  getPostgresHost(): string;
  setPostgresHost(value: string): void;

  getPostgresUsername(): string;
  setPostgresUsername(value: string): void;

  hasPostgresPassword(): boolean;
  clearPostgresPassword(): void;
  getPostgresPassword(): Secret | undefined;
  setPostgresPassword(value?: Secret): void;

  getPostgresDatabase(): string;
  setPostgresDatabase(value: string): void;

  getPostgresPort(): number;
  setPostgresPort(value: number): void;

  getPostgresSslMode(): string;
  setPostgresSslMode(value: string): void;

  getHttpBaseUrl(): string;
  setHttpBaseUrl(value: string): void;

  hasHttpHeadersJson(): boolean;
  clearHttpHeadersJson(): void;
  getHttpHeadersJson(): Secret | undefined;
  setHttpHeadersJson(value?: Secret): void;

  getHttpDocsUrl(): string;
  setHttpDocsUrl(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Connection.AsObject;
  static toObject(includeInstance: boolean, msg: Connection): Connection.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: Connection, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Connection;
  static deserializeBinaryFromReader(message: Connection, reader: jspb.BinaryReader): Connection;
}

export namespace Connection {
  export type AsObject = {
    id: string,
    connectionName: string,
    bigqueryProjectId: string,
    cloudStorageBucket: string,
    isDefault: boolean,
    authorEmail: string,
    createdAt: number,
    updatedAt: number,
    datasetCount: number,
    canStoreFiles: boolean,
    connectionType: ConnectionTypeMap[keyof ConnectionTypeMap],
    snowflakeAccountId: string,
    snowflakeUsername: string,
    snowflakePassword?: Secret.AsObject,
    snowflakeWarehouse: string,
    bigqueryKey?: Secret.AsObject,
    snowflakeKey?: Secret.AsObject,
    wherobotsHost: string,
    wherobotsKey?: Secret.AsObject,
    wherobotsRuntime: string,
    wherobotsRegion: string,
    postgresHost: string,
    postgresUsername: string,
    postgresPassword?: Secret.AsObject,
    postgresDatabase: string,
    postgresPort: number,
    postgresSslMode: string,
    httpBaseUrl: string,
    httpHeadersJson?: Secret.AsObject,
    httpDocsUrl: string,
  }
}

export class Secret extends jspb.Message {
  getClientEncrypted(): string;
  setClientEncrypted(value: string): void;

  getServerEncrypted(): string;
  setServerEncrypted(value: string): void;

  getLength(): number;
  setLength(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Secret.AsObject;
  static toObject(includeInstance: boolean, msg: Secret): Secret.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: Secret, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Secret;
  static deserializeBinaryFromReader(message: Secret, reader: jspb.BinaryReader): Secret;
}

export namespace Secret {
  export type AsObject = {
    clientEncrypted: string,
    serverEncrypted: string,
    length: number,
  }
}

export class GetUsageRequest extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetUsageRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetUsageRequest): GetUsageRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetUsageRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetUsageRequest;
  static deserializeBinaryFromReader(message: GetUsageRequest, reader: jspb.BinaryReader): GetUsageRequest;
}

export namespace GetUsageRequest {
  export type AsObject = {
  }
}

export class GetUsageResponse extends jspb.Message {
  getTotalReports(): number;
  setTotalReports(value: number): void;

  getTotalQueries(): number;
  setTotalQueries(value: number): void;

  getTotalFiles(): number;
  setTotalFiles(value: number): void;

  getTotalAuthors(): number;
  setTotalAuthors(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetUsageResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetUsageResponse): GetUsageResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetUsageResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetUsageResponse;
  static deserializeBinaryFromReader(message: GetUsageResponse, reader: jspb.BinaryReader): GetUsageResponse;
}

export namespace GetUsageResponse {
  export type AsObject = {
    totalReports: number,
    totalQueries: number,
    totalFiles: number,
    totalAuthors: number,
  }
}

export class SetDiscoverableRequest extends jspb.Message {
  getReportId(): string;
  setReportId(value: string): void;

  getDiscoverable(): boolean;
  setDiscoverable(value: boolean): void;

  getAllowEdit(): boolean;
  setAllowEdit(value: boolean): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): SetDiscoverableRequest.AsObject;
  static toObject(includeInstance: boolean, msg: SetDiscoverableRequest): SetDiscoverableRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: SetDiscoverableRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): SetDiscoverableRequest;
  static deserializeBinaryFromReader(message: SetDiscoverableRequest, reader: jspb.BinaryReader): SetDiscoverableRequest;
}

export namespace SetDiscoverableRequest {
  export type AsObject = {
    reportId: string,
    discoverable: boolean,
    allowEdit: boolean,
  }
}

export class SetDiscoverableResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): SetDiscoverableResponse.AsObject;
  static toObject(includeInstance: boolean, msg: SetDiscoverableResponse): SetDiscoverableResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: SetDiscoverableResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): SetDiscoverableResponse;
  static deserializeBinaryFromReader(message: SetDiscoverableResponse, reader: jspb.BinaryReader): SetDiscoverableResponse;
}

export namespace SetDiscoverableResponse {
  export type AsObject = {
  }
}

export class RemoveDatasetRequest extends jspb.Message {
  getDatasetId(): string;
  setDatasetId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RemoveDatasetRequest.AsObject;
  static toObject(includeInstance: boolean, msg: RemoveDatasetRequest): RemoveDatasetRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: RemoveDatasetRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RemoveDatasetRequest;
  static deserializeBinaryFromReader(message: RemoveDatasetRequest, reader: jspb.BinaryReader): RemoveDatasetRequest;
}

export namespace RemoveDatasetRequest {
  export type AsObject = {
    datasetId: string,
  }
}

export class RemoveDatasetResponse extends jspb.Message {
  getDatasetId(): string;
  setDatasetId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RemoveDatasetResponse.AsObject;
  static toObject(includeInstance: boolean, msg: RemoveDatasetResponse): RemoveDatasetResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: RemoveDatasetResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RemoveDatasetResponse;
  static deserializeBinaryFromReader(message: RemoveDatasetResponse, reader: jspb.BinaryReader): RemoveDatasetResponse;
}

export namespace RemoveDatasetResponse {
  export type AsObject = {
    datasetId: string,
  }
}

export class StreamOptions extends jspb.Message {
  getSequence(): number;
  setSequence(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): StreamOptions.AsObject;
  static toObject(includeInstance: boolean, msg: StreamOptions): StreamOptions.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: StreamOptions, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): StreamOptions;
  static deserializeBinaryFromReader(message: StreamOptions, reader: jspb.BinaryReader): StreamOptions;
}

export namespace StreamOptions {
  export type AsObject = {
    sequence: number,
  }
}

export class GetEnvRequest extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetEnvRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetEnvRequest): GetEnvRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetEnvRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetEnvRequest;
  static deserializeBinaryFromReader(message: GetEnvRequest, reader: jspb.BinaryReader): GetEnvRequest;
}

export namespace GetEnvRequest {
  export type AsObject = {
  }
}

export class GetEnvResponse extends jspb.Message {
  clearVariablesList(): void;
  getVariablesList(): Array<GetEnvResponse.Variable>;
  setVariablesList(value: Array<GetEnvResponse.Variable>): void;
  addVariables(value?: GetEnvResponse.Variable, index?: number): GetEnvResponse.Variable;

  getServerTime(): number;
  setServerTime(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetEnvResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetEnvResponse): GetEnvResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetEnvResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetEnvResponse;
  static deserializeBinaryFromReader(message: GetEnvResponse, reader: jspb.BinaryReader): GetEnvResponse;
}

export namespace GetEnvResponse {
  export type AsObject = {
    variablesList: Array<GetEnvResponse.Variable.AsObject>,
    serverTime: number,
  }

  export class Variable extends jspb.Message {
    getType(): GetEnvResponse.Variable.TypeMap[keyof GetEnvResponse.Variable.TypeMap];
    setType(value: GetEnvResponse.Variable.TypeMap[keyof GetEnvResponse.Variable.TypeMap]): void;

    getValue(): string;
    setValue(value: string): void;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): Variable.AsObject;
    static toObject(includeInstance: boolean, msg: Variable): Variable.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: Variable, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): Variable;
    static deserializeBinaryFromReader(message: Variable, reader: jspb.BinaryReader): Variable;
  }

  export namespace Variable {
    export type AsObject = {
      type: GetEnvResponse.Variable.TypeMap[keyof GetEnvResponse.Variable.TypeMap],
      value: string,
    }

    export interface TypeMap {
      TYPE_UNSPECIFIED: 0;
      TYPE_MAPBOX_TOKEN: 1;
      TYPE_UX_DATA_DOCUMENTATION: 2;
      TYPE_UX_HOMEPAGE: 3;
      TYPE_ALLOW_FILE_UPLOAD: 4;
      TYPE_DATASOURCE: 5;
      TYPE_STORAGE: 6;
      TYPE_REQUIRE_AMAZON_OIDC: 7;
      TYPE_REQUIRE_IAP: 8;
      TYPE_DISABLE_USAGE_STATS: 9;
      TYPE_REQUIRE_GOOGLE_OAUTH: 10;
      TYPE_BIGQUERY_PROJECT_ID: 11;
      TYPE_CLOUD_STORAGE_BUCKET: 12;
      TYPE_UX_ACCESS_ERROR_INFO_HTML: 13;
      TYPE_UX_NOT_FOUND_ERROR_INFO_HTML: 14;
      TYPE_UX_SAMPLE_QUERY_SQL: 15;
      TYPE_AES_KEY: 16;
      TYPE_AES_IV: 17;
      TYPE_AUTH_ENABLED: 18;
      TYPE_USER_DEFINED_CONNECTION: 19;
      TYPE_UX_DISABLE_VERSION_CHECK: 20;
      TYPE_ALLOW_WORKSPACE_CREATION: 21;
      TYPE_WORKSPACE_DEFAULT_ROLE: 22;
      TYPE_SECRETS_ENABLED: 23;
      TYPE_CLOUD_UX_CONFIG_JSON: 24;
      TYPE_DEKART_CLOUD: 25;
      TYPE_MAX_FILE_UPLOAD_SIZE: 26;
      TYPE_IS_SNOWPARK: 27;
      TYPE_STORE_MAP_PREVIEW: 28;
      TYPE_REQUIRE_OIDC: 29;
      TYPE_VERSION_CHECK_URL: 30;
      TYPE_VERSION_CHECK_FORCE_CURRENT_VERSION: 31;
      TYPE_INSTANCE_ID: 32;
      TYPE_GEOSQL_MCP_URL: 33;
      TYPE_EMAIL_LOGIN: 34;
      TYPE_REQUIRE_EMAIL: 35;
      TYPE_GOOGLE_SIGN_IN: 36;
    }

    export const Type: TypeMap;
  }
}

export class RedirectState extends jspb.Message {
  getTokenJson(): string;
  setTokenJson(value: string): void;

  getError(): string;
  setError(value: string): void;

  getSensitiveScopesGranted(): boolean;
  setSensitiveScopesGranted(value: boolean): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RedirectState.AsObject;
  static toObject(includeInstance: boolean, msg: RedirectState): RedirectState.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: RedirectState, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RedirectState;
  static deserializeBinaryFromReader(message: RedirectState, reader: jspb.BinaryReader): RedirectState;
}

export namespace RedirectState {
  export type AsObject = {
    tokenJson: string,
    error: string,
    sensitiveScopesGranted: boolean,
  }
}

export class AuthState extends jspb.Message {
  getAction(): AuthState.ActionMap[keyof AuthState.ActionMap];
  setAction(value: AuthState.ActionMap[keyof AuthState.ActionMap]): void;

  getAuthUrl(): string;
  setAuthUrl(value: string): void;

  getUiUrl(): string;
  setUiUrl(value: string): void;

  getAccessTokenToRevoke(): string;
  setAccessTokenToRevoke(value: string): void;

  getSwitchAccount(): boolean;
  setSwitchAccount(value: boolean): void;

  getSensitiveScope(): boolean;
  setSensitiveScope(value: boolean): void;

  getLoginHint(): string;
  setLoginHint(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AuthState.AsObject;
  static toObject(includeInstance: boolean, msg: AuthState): AuthState.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: AuthState, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AuthState;
  static deserializeBinaryFromReader(message: AuthState, reader: jspb.BinaryReader): AuthState;
}

export namespace AuthState {
  export type AsObject = {
    action: AuthState.ActionMap[keyof AuthState.ActionMap],
    authUrl: string,
    uiUrl: string,
    accessTokenToRevoke: string,
    switchAccount: boolean,
    sensitiveScope: boolean,
    loginHint: string,
  }

  export interface ActionMap {
    ACTION_UNSPECIFIED: 0;
    ACTION_REQUEST_CODE: 1;
    ACTION_REQUEST_TOKEN: 2;
    ACTION_REVOKE: 3;
  }

  export const Action: ActionMap;
}

export class DeviceStartRequest extends jspb.Message {
  getDeviceName(): string;
  setDeviceName(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): DeviceStartRequest.AsObject;
  static toObject(includeInstance: boolean, msg: DeviceStartRequest): DeviceStartRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: DeviceStartRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): DeviceStartRequest;
  static deserializeBinaryFromReader(message: DeviceStartRequest, reader: jspb.BinaryReader): DeviceStartRequest;
}

export namespace DeviceStartRequest {
  export type AsObject = {
    deviceName: string,
  }
}

export class DeviceStartResponse extends jspb.Message {
  getDeviceId(): string;
  setDeviceId(value: string): void;

  getAuthUrl(): string;
  setAuthUrl(value: string): void;

  getExpiresIn(): number;
  setExpiresIn(value: number): void;

  getInterval(): number;
  setInterval(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): DeviceStartResponse.AsObject;
  static toObject(includeInstance: boolean, msg: DeviceStartResponse): DeviceStartResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: DeviceStartResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): DeviceStartResponse;
  static deserializeBinaryFromReader(message: DeviceStartResponse, reader: jspb.BinaryReader): DeviceStartResponse;
}

export namespace DeviceStartResponse {
  export type AsObject = {
    deviceId: string,
    authUrl: string,
    expiresIn: number,
    interval: number,
  }
}

export class DeviceTokenRequest extends jspb.Message {
  getDeviceId(): string;
  setDeviceId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): DeviceTokenRequest.AsObject;
  static toObject(includeInstance: boolean, msg: DeviceTokenRequest): DeviceTokenRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: DeviceTokenRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): DeviceTokenRequest;
  static deserializeBinaryFromReader(message: DeviceTokenRequest, reader: jspb.BinaryReader): DeviceTokenRequest;
}

export namespace DeviceTokenRequest {
  export type AsObject = {
    deviceId: string,
  }
}

export class DeviceTokenResponse extends jspb.Message {
  getStatus(): string;
  setStatus(value: string): void;

  getToken(): string;
  setToken(value: string): void;

  getError(): string;
  setError(value: string): void;

  getExpiresIn(): number;
  setExpiresIn(value: number): void;

  getEmail(): string;
  setEmail(value: string): void;

  getWorkspaceId(): string;
  setWorkspaceId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): DeviceTokenResponse.AsObject;
  static toObject(includeInstance: boolean, msg: DeviceTokenResponse): DeviceTokenResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: DeviceTokenResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): DeviceTokenResponse;
  static deserializeBinaryFromReader(message: DeviceTokenResponse, reader: jspb.BinaryReader): DeviceTokenResponse;
}

export namespace DeviceTokenResponse {
  export type AsObject = {
    status: string,
    token: string,
    error: string,
    expiresIn: number,
    email: string,
    workspaceId: string,
  }
}

export class AuthorizeDeviceRequest extends jspb.Message {
  getDeviceId(): string;
  setDeviceId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AuthorizeDeviceRequest.AsObject;
  static toObject(includeInstance: boolean, msg: AuthorizeDeviceRequest): AuthorizeDeviceRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: AuthorizeDeviceRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AuthorizeDeviceRequest;
  static deserializeBinaryFromReader(message: AuthorizeDeviceRequest, reader: jspb.BinaryReader): AuthorizeDeviceRequest;
}

export namespace AuthorizeDeviceRequest {
  export type AsObject = {
    deviceId: string,
  }
}

export class AuthorizeDeviceResponse extends jspb.Message {
  getStatus(): string;
  setStatus(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AuthorizeDeviceResponse.AsObject;
  static toObject(includeInstance: boolean, msg: AuthorizeDeviceResponse): AuthorizeDeviceResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: AuthorizeDeviceResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AuthorizeDeviceResponse;
  static deserializeBinaryFromReader(message: AuthorizeDeviceResponse, reader: jspb.BinaryReader): AuthorizeDeviceResponse;
}

export namespace AuthorizeDeviceResponse {
  export type AsObject = {
    status: string,
  }
}

export class DeviceToken extends jspb.Message {
  getId(): string;
  setId(value: string): void;

  getDeviceName(): string;
  setDeviceName(value: string): void;

  getTokenPreview(): string;
  setTokenPreview(value: string): void;

  getCreatedAt(): number;
  setCreatedAt(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): DeviceToken.AsObject;
  static toObject(includeInstance: boolean, msg: DeviceToken): DeviceToken.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: DeviceToken, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): DeviceToken;
  static deserializeBinaryFromReader(message: DeviceToken, reader: jspb.BinaryReader): DeviceToken;
}

export namespace DeviceToken {
  export type AsObject = {
    id: string,
    deviceName: string,
    tokenPreview: string,
    createdAt: number,
  }
}

export class CreateDeviceTokenRequest extends jspb.Message {
  getDeviceName(): string;
  setDeviceName(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateDeviceTokenRequest.AsObject;
  static toObject(includeInstance: boolean, msg: CreateDeviceTokenRequest): CreateDeviceTokenRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CreateDeviceTokenRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateDeviceTokenRequest;
  static deserializeBinaryFromReader(message: CreateDeviceTokenRequest, reader: jspb.BinaryReader): CreateDeviceTokenRequest;
}

export namespace CreateDeviceTokenRequest {
  export type AsObject = {
    deviceName: string,
  }
}

export class CreateDeviceTokenResponse extends jspb.Message {
  getToken(): string;
  setToken(value: string): void;

  getExpiresIn(): number;
  setExpiresIn(value: number): void;

  hasDeviceToken(): boolean;
  clearDeviceToken(): void;
  getDeviceToken(): DeviceToken | undefined;
  setDeviceToken(value?: DeviceToken): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateDeviceTokenResponse.AsObject;
  static toObject(includeInstance: boolean, msg: CreateDeviceTokenResponse): CreateDeviceTokenResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CreateDeviceTokenResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateDeviceTokenResponse;
  static deserializeBinaryFromReader(message: CreateDeviceTokenResponse, reader: jspb.BinaryReader): CreateDeviceTokenResponse;
}

export namespace CreateDeviceTokenResponse {
  export type AsObject = {
    token: string,
    expiresIn: number,
    deviceToken?: DeviceToken.AsObject,
  }
}

export class ListDeviceTokensRequest extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ListDeviceTokensRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ListDeviceTokensRequest): ListDeviceTokensRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ListDeviceTokensRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ListDeviceTokensRequest;
  static deserializeBinaryFromReader(message: ListDeviceTokensRequest, reader: jspb.BinaryReader): ListDeviceTokensRequest;
}

export namespace ListDeviceTokensRequest {
  export type AsObject = {
  }
}

export class ListDeviceTokensResponse extends jspb.Message {
  clearTokensList(): void;
  getTokensList(): Array<DeviceToken>;
  setTokensList(value: Array<DeviceToken>): void;
  addTokens(value?: DeviceToken, index?: number): DeviceToken;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ListDeviceTokensResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ListDeviceTokensResponse): ListDeviceTokensResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ListDeviceTokensResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ListDeviceTokensResponse;
  static deserializeBinaryFromReader(message: ListDeviceTokensResponse, reader: jspb.BinaryReader): ListDeviceTokensResponse;
}

export namespace ListDeviceTokensResponse {
  export type AsObject = {
    tokensList: Array<DeviceToken.AsObject>,
  }
}

export class RevokeDeviceTokenRequest extends jspb.Message {
  getTokenId(): string;
  setTokenId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RevokeDeviceTokenRequest.AsObject;
  static toObject(includeInstance: boolean, msg: RevokeDeviceTokenRequest): RevokeDeviceTokenRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: RevokeDeviceTokenRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RevokeDeviceTokenRequest;
  static deserializeBinaryFromReader(message: RevokeDeviceTokenRequest, reader: jspb.BinaryReader): RevokeDeviceTokenRequest;
}

export namespace RevokeDeviceTokenRequest {
  export type AsObject = {
    tokenId: string,
  }
}

export class RevokeDeviceTokenResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RevokeDeviceTokenResponse.AsObject;
  static toObject(includeInstance: boolean, msg: RevokeDeviceTokenResponse): RevokeDeviceTokenResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: RevokeDeviceTokenResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RevokeDeviceTokenResponse;
  static deserializeBinaryFromReader(message: RevokeDeviceTokenResponse, reader: jspb.BinaryReader): RevokeDeviceTokenResponse;
}

export namespace RevokeDeviceTokenResponse {
  export type AsObject = {
  }
}

export class ArchiveReportRequest extends jspb.Message {
  getReportId(): string;
  setReportId(value: string): void;

  getArchive(): boolean;
  setArchive(value: boolean): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ArchiveReportRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ArchiveReportRequest): ArchiveReportRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ArchiveReportRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ArchiveReportRequest;
  static deserializeBinaryFromReader(message: ArchiveReportRequest, reader: jspb.BinaryReader): ArchiveReportRequest;
}

export namespace ArchiveReportRequest {
  export type AsObject = {
    reportId: string,
    archive: boolean,
  }
}

export class ArchiveReportResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ArchiveReportResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ArchiveReportResponse): ArchiveReportResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ArchiveReportResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ArchiveReportResponse;
  static deserializeBinaryFromReader(message: ArchiveReportResponse, reader: jspb.BinaryReader): ArchiveReportResponse;
}

export namespace ArchiveReportResponse {
  export type AsObject = {
  }
}

export class ReportListRequest extends jspb.Message {
  hasStreamOptions(): boolean;
  clearStreamOptions(): void;
  getStreamOptions(): StreamOptions | undefined;
  setStreamOptions(value?: StreamOptions): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ReportListRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ReportListRequest): ReportListRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ReportListRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ReportListRequest;
  static deserializeBinaryFromReader(message: ReportListRequest, reader: jspb.BinaryReader): ReportListRequest;
}

export namespace ReportListRequest {
  export type AsObject = {
    streamOptions?: StreamOptions.AsObject,
  }
}

export class ReportListResponse extends jspb.Message {
  clearReportsList(): void;
  getReportsList(): Array<Report>;
  setReportsList(value: Array<Report>): void;
  addReports(value?: Report, index?: number): Report;

  hasStreamOptions(): boolean;
  clearStreamOptions(): void;
  getStreamOptions(): StreamOptions | undefined;
  setStreamOptions(value?: StreamOptions): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ReportListResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ReportListResponse): ReportListResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ReportListResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ReportListResponse;
  static deserializeBinaryFromReader(message: ReportListResponse, reader: jspb.BinaryReader): ReportListResponse;
}

export namespace ReportListResponse {
  export type AsObject = {
    reportsList: Array<Report.AsObject>,
    streamOptions?: StreamOptions.AsObject,
  }
}

export class Readme extends jspb.Message {
  getMarkdown(): string;
  setMarkdown(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Readme.AsObject;
  static toObject(includeInstance: boolean, msg: Readme): Readme.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: Readme, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Readme;
  static deserializeBinaryFromReader(message: Readme, reader: jspb.BinaryReader): Readme;
}

export namespace Readme {
  export type AsObject = {
    markdown: string,
  }
}

export class ReportAnalytics extends jspb.Message {
  getViewersTotal(): number;
  setViewersTotal(value: number): void;

  getViewers7d(): number;
  setViewers7d(value: number): void;

  getViewers24h(): number;
  setViewers24h(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ReportAnalytics.AsObject;
  static toObject(includeInstance: boolean, msg: ReportAnalytics): ReportAnalytics.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ReportAnalytics, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ReportAnalytics;
  static deserializeBinaryFromReader(message: ReportAnalytics, reader: jspb.BinaryReader): ReportAnalytics;
}

export namespace ReportAnalytics {
  export type AsObject = {
    viewersTotal: number,
    viewers7d: number,
    viewers24h: number,
  }
}

export class Report extends jspb.Message {
  getId(): string;
  setId(value: string): void;

  getMapConfig(): string;
  setMapConfig(value: string): void;

  getTitle(): string;
  setTitle(value: string): void;

  getArchived(): boolean;
  setArchived(value: boolean): void;

  getCanWrite(): boolean;
  setCanWrite(value: boolean): void;

  getAuthorEmail(): string;
  setAuthorEmail(value: string): void;

  getDiscoverable(): boolean;
  setDiscoverable(value: boolean): void;

  getAllowEdit(): boolean;
  setAllowEdit(value: boolean): void;

  getIsAuthor(): boolean;
  setIsAuthor(value: boolean): void;

  getCreatedAt(): number;
  setCreatedAt(value: number): void;

  getUpdatedAt(): number;
  setUpdatedAt(value: number): void;

  getIsSharable(): boolean;
  setIsSharable(value: boolean): void;

  getNeedSensitiveScope(): boolean;
  setNeedSensitiveScope(value: boolean): void;

  getIsPlayground(): boolean;
  setIsPlayground(value: boolean): void;

  getIsPublic(): boolean;
  setIsPublic(value: boolean): void;

  getAllowExport(): boolean;
  setAllowExport(value: boolean): void;

  clearQueryParamsList(): void;
  getQueryParamsList(): Array<QueryParam>;
  setQueryParamsList(value: Array<QueryParam>): void;
  addQueryParams(value?: QueryParam, index?: number): QueryParam;

  hasReadme(): boolean;
  clearReadme(): void;
  getReadme(): Readme | undefined;
  setReadme(value?: Readme): void;

  getHasDirectAccess(): boolean;
  setHasDirectAccess(value: boolean): void;

  getTrackViewers(): boolean;
  setTrackViewers(value: boolean): void;

  getCanRefresh(): boolean;
  setCanRefresh(value: boolean): void;

  getAutoRefreshIntervalSeconds(): number;
  setAutoRefreshIntervalSeconds(value: number): void;

  getVersionId(): string;
  setVersionId(value: string): void;

  getHasMapPreview(): boolean;
  setHasMapPreview(value: boolean): void;

  clearConnectionTypesList(): void;
  getConnectionTypesList(): Array<ConnectionTypeMap[keyof ConnectionTypeMap]>;
  setConnectionTypesList(value: Array<ConnectionTypeMap[keyof ConnectionTypeMap]>): void;
  addConnectionTypes(value: ConnectionTypeMap[keyof ConnectionTypeMap], index?: number): ConnectionTypeMap[keyof ConnectionTypeMap];

  getWidgetsConfig(): string;
  setWidgetsConfig(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Report.AsObject;
  static toObject(includeInstance: boolean, msg: Report): Report.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: Report, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Report;
  static deserializeBinaryFromReader(message: Report, reader: jspb.BinaryReader): Report;
}

export namespace Report {
  export type AsObject = {
    id: string,
    mapConfig: string,
    title: string,
    archived: boolean,
    canWrite: boolean,
    authorEmail: string,
    discoverable: boolean,
    allowEdit: boolean,
    isAuthor: boolean,
    createdAt: number,
    updatedAt: number,
    isSharable: boolean,
    needSensitiveScope: boolean,
    isPlayground: boolean,
    isPublic: boolean,
    allowExport: boolean,
    queryParamsList: Array<QueryParam.AsObject>,
    readme?: Readme.AsObject,
    hasDirectAccess: boolean,
    trackViewers: boolean,
    canRefresh: boolean,
    autoRefreshIntervalSeconds: number,
    versionId: string,
    hasMapPreview: boolean,
    connectionTypesList: Array<ConnectionTypeMap[keyof ConnectionTypeMap]>,
    widgetsConfig: string,
  }
}

export class Dataset extends jspb.Message {
  getId(): string;
  setId(value: string): void;

  getReportId(): string;
  setReportId(value: string): void;

  getQueryId(): string;
  setQueryId(value: string): void;

  getCreatedAt(): number;
  setCreatedAt(value: number): void;

  getUpdatedAt(): number;
  setUpdatedAt(value: number): void;

  getFileId(): string;
  setFileId(value: string): void;

  getName(): string;
  setName(value: string): void;

  getConnectionId(): string;
  setConnectionId(value: string): void;

  getConnectionType(): ConnectionTypeMap[keyof ConnectionTypeMap];
  setConnectionType(value: ConnectionTypeMap[keyof ConnectionTypeMap]): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Dataset.AsObject;
  static toObject(includeInstance: boolean, msg: Dataset): Dataset.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: Dataset, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Dataset;
  static deserializeBinaryFromReader(message: Dataset, reader: jspb.BinaryReader): Dataset;
}

export namespace Dataset {
  export type AsObject = {
    id: string,
    reportId: string,
    queryId: string,
    createdAt: number,
    updatedAt: number,
    fileId: string,
    name: string,
    connectionId: string,
    connectionType: ConnectionTypeMap[keyof ConnectionTypeMap],
  }
}

export class HTTPSourceRevision extends jspb.Message {
  getFileName(): string;
  setFileName(value: string): void;

  getConnectionId(): string;
  setConnectionId(value: string): void;

  getUrl(): string;
  setUrl(value: string): void;

  getSourceId(): string;
  setSourceId(value: string): void;

  getExtension$(): string;
  setExtension$(value: string): void;

  getUrlSql(): string;
  setUrlSql(value: string): void;

  getUrlTemplate(): string;
  setUrlTemplate(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): HTTPSourceRevision.AsObject;
  static toObject(includeInstance: boolean, msg: HTTPSourceRevision): HTTPSourceRevision.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: HTTPSourceRevision, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): HTTPSourceRevision;
  static deserializeBinaryFromReader(message: HTTPSourceRevision, reader: jspb.BinaryReader): HTTPSourceRevision;
}

export namespace HTTPSourceRevision {
  export type AsObject = {
    fileName: string,
    connectionId: string,
    url: string,
    sourceId: string,
    extension: string,
    urlSql: string,
    urlTemplate: string,
  }
}

export class QueryJob extends jspb.Message {
  getId(): string;
  setId(value: string): void;

  getQueryId(): string;
  setQueryId(value: string): void;

  getQueryText(): string;
  setQueryText(value: string): void;

  getJobResultId(): string;
  setJobResultId(value: string): void;

  getJobError(): string;
  setJobError(value: string): void;

  getJobDuration(): number;
  setJobDuration(value: number): void;

  getTotalRows(): number;
  setTotalRows(value: number): void;

  getBytesProcessed(): number;
  setBytesProcessed(value: number): void;

  getResultSize(): number;
  setResultSize(value: number): void;

  getCreatedAt(): number;
  setCreatedAt(value: number): void;

  getUpdatedAt(): number;
  setUpdatedAt(value: number): void;

  getJobStatus(): QueryJob.JobStatusMap[keyof QueryJob.JobStatusMap];
  setJobStatus(value: QueryJob.JobStatusMap[keyof QueryJob.JobStatusMap]): void;

  getDwJobId(): string;
  setDwJobId(value: string): void;

  getQueryParamsHash(): string;
  setQueryParamsHash(value: string): void;

  getResultExtension(): string;
  setResultExtension(value: string): void;

  getDatasetId(): string;
  setDatasetId(value: string): void;

  clearHttpSourcesList(): void;
  getHttpSourcesList(): Array<HTTPSourceRevision>;
  setHttpSourcesList(value: Array<HTTPSourceRevision>): void;
  addHttpSources(value?: HTTPSourceRevision, index?: number): HTTPSourceRevision;

  clearDependencyRevisionsList(): void;
  getDependencyRevisionsList(): Array<QueryJobDependencyRevision>;
  setDependencyRevisionsList(value: Array<QueryJobDependencyRevision>): void;
  addDependencyRevisions(value?: QueryJobDependencyRevision, index?: number): QueryJobDependencyRevision;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): QueryJob.AsObject;
  static toObject(includeInstance: boolean, msg: QueryJob): QueryJob.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: QueryJob, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): QueryJob;
  static deserializeBinaryFromReader(message: QueryJob, reader: jspb.BinaryReader): QueryJob;
}

export namespace QueryJob {
  export type AsObject = {
    id: string,
    queryId: string,
    queryText: string,
    jobResultId: string,
    jobError: string,
    jobDuration: number,
    totalRows: number,
    bytesProcessed: number,
    resultSize: number,
    createdAt: number,
    updatedAt: number,
    jobStatus: QueryJob.JobStatusMap[keyof QueryJob.JobStatusMap],
    dwJobId: string,
    queryParamsHash: string,
    resultExtension: string,
    datasetId: string,
    httpSourcesList: Array<HTTPSourceRevision.AsObject>,
    dependencyRevisionsList: Array<QueryJobDependencyRevision.AsObject>,
  }

  export interface JobStatusMap {
    JOB_STATUS_UNSPECIFIED: 0;
    JOB_STATUS_PENDING: 1;
    JOB_STATUS_RUNNING: 2;
    JOB_STATUS_DONE_LEGACY: 3;
    JOB_STATUS_READING_RESULTS: 4;
    JOB_STATUS_DONE: 5;
  }

  export const JobStatus: JobStatusMap;
}

export class QueryJobDependencyRevision extends jspb.Message {
  getDatasetId(): string;
  setDatasetId(value: string): void;

  getQueryJobId(): string;
  setQueryJobId(value: string): void;

  getFileSourceId(): string;
  setFileSourceId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): QueryJobDependencyRevision.AsObject;
  static toObject(includeInstance: boolean, msg: QueryJobDependencyRevision): QueryJobDependencyRevision.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: QueryJobDependencyRevision, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): QueryJobDependencyRevision;
  static deserializeBinaryFromReader(message: QueryJobDependencyRevision, reader: jspb.BinaryReader): QueryJobDependencyRevision;
}

export namespace QueryJobDependencyRevision {
  export type AsObject = {
    datasetId: string,
    queryJobId: string,
    fileSourceId: string,
  }
}

export class Query extends jspb.Message {
  getId(): string;
  setId(value: string): void;

  getQueryText(): string;
  setQueryText(value: string): void;

  getCreatedAt(): number;
  setCreatedAt(value: number): void;

  getUpdatedAt(): number;
  setUpdatedAt(value: number): void;

  getQuerySource(): Query.QuerySourceMap[keyof Query.QuerySourceMap];
  setQuerySource(value: Query.QuerySourceMap[keyof Query.QuerySourceMap]): void;

  getQuerySourceId(): string;
  setQuerySourceId(value: string): void;

  clearDuckdbDependencyDatasetIdsList(): void;
  getDuckdbDependencyDatasetIdsList(): Array<string>;
  setDuckdbDependencyDatasetIdsList(value: Array<string>): void;
  addDuckdbDependencyDatasetIds(value: string, index?: number): string;

  getDuckdbValidationError(): string;
  setDuckdbValidationError(value: string): void;

  getExecutionEngine(): QueryExecutionEngineMap[keyof QueryExecutionEngineMap];
  setExecutionEngine(value: QueryExecutionEngineMap[keyof QueryExecutionEngineMap]): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Query.AsObject;
  static toObject(includeInstance: boolean, msg: Query): Query.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: Query, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Query;
  static deserializeBinaryFromReader(message: Query, reader: jspb.BinaryReader): Query;
}

export namespace Query {
  export type AsObject = {
    id: string,
    queryText: string,
    createdAt: number,
    updatedAt: number,
    querySource: Query.QuerySourceMap[keyof Query.QuerySourceMap],
    querySourceId: string,
    duckdbDependencyDatasetIdsList: Array<string>,
    duckdbValidationError: string,
    executionEngine: QueryExecutionEngineMap[keyof QueryExecutionEngineMap],
  }

  export interface QuerySourceMap {
    QUERY_SOURCE_UNSPECIFIED: 0;
    QUERY_SOURCE_INLINE: 1;
    QUERY_SOURCE_STORAGE: 2;
  }

  export const QuerySource: QuerySourceMap;
}

export class File extends jspb.Message {
  getId(): string;
  setId(value: string): void;

  getName(): string;
  setName(value: string): void;

  getMimeType(): string;
  setMimeType(value: string): void;

  getSize(): number;
  setSize(value: number): void;

  getSourceId(): string;
  setSourceId(value: string): void;

  getCreatedAt(): number;
  setCreatedAt(value: number): void;

  getUpdatedAt(): number;
  setUpdatedAt(value: number): void;

  getFileStatus(): File.StatusMap[keyof File.StatusMap];
  setFileStatus(value: File.StatusMap[keyof File.StatusMap]): void;

  getUploadError(): string;
  setUploadError(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): File.AsObject;
  static toObject(includeInstance: boolean, msg: File): File.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: File, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): File;
  static deserializeBinaryFromReader(message: File, reader: jspb.BinaryReader): File;
}

export namespace File {
  export type AsObject = {
    id: string,
    name: string,
    mimeType: string,
    size: number,
    sourceId: string,
    createdAt: number,
    updatedAt: number,
    fileStatus: File.StatusMap[keyof File.StatusMap],
    uploadError: string,
  }

  export interface StatusMap {
    STATUS_UNSPECIFIED: 0;
    STATUS_NEW: 1;
    STATUS_RECEIVED: 2;
    STATUS_STORED: 3;
  }

  export const Status: StatusMap;
}

export class UpdateReportRequest extends jspb.Message {
  getReportId(): string;
  setReportId(value: string): void;

  getMapConfig(): string;
  setMapConfig(value: string): void;

  getTitle(): string;
  setTitle(value: string): void;

  clearQueryList(): void;
  getQueryList(): Array<Query>;
  setQueryList(value: Array<Query>): void;
  addQuery(value?: Query, index?: number): Query;

  clearQueryParamsList(): void;
  getQueryParamsList(): Array<QueryParam>;
  setQueryParamsList(value: Array<QueryParam>): void;
  addQueryParams(value?: QueryParam, index?: number): QueryParam;

  hasReadme(): boolean;
  clearReadme(): void;
  getReadme(): Readme | undefined;
  setReadme(value?: Readme): void;

  hasWidgetsConfig(): boolean;
  clearWidgetsConfig(): void;
  getWidgetsConfig(): string;
  setWidgetsConfig(value: string): void;

  hasExpectedVersionId(): boolean;
  clearExpectedVersionId(): void;
  getExpectedVersionId(): string;
  setExpectedVersionId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpdateReportRequest.AsObject;
  static toObject(includeInstance: boolean, msg: UpdateReportRequest): UpdateReportRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: UpdateReportRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpdateReportRequest;
  static deserializeBinaryFromReader(message: UpdateReportRequest, reader: jspb.BinaryReader): UpdateReportRequest;
}

export namespace UpdateReportRequest {
  export type AsObject = {
    reportId: string,
    mapConfig: string,
    title: string,
    queryList: Array<Query.AsObject>,
    queryParamsList: Array<QueryParam.AsObject>,
    readme?: Readme.AsObject,
    widgetsConfig: string,
    expectedVersionId: string,
  }
}

export class UpdateReportResponse extends jspb.Message {
  getUpdatedAt(): number;
  setUpdatedAt(value: number): void;

  getVersionId(): string;
  setVersionId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpdateReportResponse.AsObject;
  static toObject(includeInstance: boolean, msg: UpdateReportResponse): UpdateReportResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: UpdateReportResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpdateReportResponse;
  static deserializeBinaryFromReader(message: UpdateReportResponse, reader: jspb.BinaryReader): UpdateReportResponse;
}

export namespace UpdateReportResponse {
  export type AsObject = {
    updatedAt: number,
    versionId: string,
  }
}

export class UpdateReportTitleRequest extends jspb.Message {
  getReportId(): string;
  setReportId(value: string): void;

  getTitle(): string;
  setTitle(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpdateReportTitleRequest.AsObject;
  static toObject(includeInstance: boolean, msg: UpdateReportTitleRequest): UpdateReportTitleRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: UpdateReportTitleRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpdateReportTitleRequest;
  static deserializeBinaryFromReader(message: UpdateReportTitleRequest, reader: jspb.BinaryReader): UpdateReportTitleRequest;
}

export namespace UpdateReportTitleRequest {
  export type AsObject = {
    reportId: string,
    title: string,
  }
}

export class UpdateReportTitleResponse extends jspb.Message {
  getUpdatedAt(): number;
  setUpdatedAt(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpdateReportTitleResponse.AsObject;
  static toObject(includeInstance: boolean, msg: UpdateReportTitleResponse): UpdateReportTitleResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: UpdateReportTitleResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpdateReportTitleResponse;
  static deserializeBinaryFromReader(message: UpdateReportTitleResponse, reader: jspb.BinaryReader): UpdateReportTitleResponse;
}

export namespace UpdateReportTitleResponse {
  export type AsObject = {
    updatedAt: number,
  }
}

export class UpdateReportMapConfigRequest extends jspb.Message {
  getReportId(): string;
  setReportId(value: string): void;

  getMapConfig(): string;
  setMapConfig(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpdateReportMapConfigRequest.AsObject;
  static toObject(includeInstance: boolean, msg: UpdateReportMapConfigRequest): UpdateReportMapConfigRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: UpdateReportMapConfigRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpdateReportMapConfigRequest;
  static deserializeBinaryFromReader(message: UpdateReportMapConfigRequest, reader: jspb.BinaryReader): UpdateReportMapConfigRequest;
}

export namespace UpdateReportMapConfigRequest {
  export type AsObject = {
    reportId: string,
    mapConfig: string,
  }
}

export class UpdateReportMapConfigResponse extends jspb.Message {
  getUpdatedAt(): number;
  setUpdatedAt(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpdateReportMapConfigResponse.AsObject;
  static toObject(includeInstance: boolean, msg: UpdateReportMapConfigResponse): UpdateReportMapConfigResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: UpdateReportMapConfigResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpdateReportMapConfigResponse;
  static deserializeBinaryFromReader(message: UpdateReportMapConfigResponse, reader: jspb.BinaryReader): UpdateReportMapConfigResponse;
}

export namespace UpdateReportMapConfigResponse {
  export type AsObject = {
    updatedAt: number,
  }
}

export class UpdateReportWidgetsConfigRequest extends jspb.Message {
  getReportId(): string;
  setReportId(value: string): void;

  getWidgetsConfig(): string;
  setWidgetsConfig(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpdateReportWidgetsConfigRequest.AsObject;
  static toObject(includeInstance: boolean, msg: UpdateReportWidgetsConfigRequest): UpdateReportWidgetsConfigRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: UpdateReportWidgetsConfigRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpdateReportWidgetsConfigRequest;
  static deserializeBinaryFromReader(message: UpdateReportWidgetsConfigRequest, reader: jspb.BinaryReader): UpdateReportWidgetsConfigRequest;
}

export namespace UpdateReportWidgetsConfigRequest {
  export type AsObject = {
    reportId: string,
    widgetsConfig: string,
  }
}

export class UpdateReportWidgetsConfigResponse extends jspb.Message {
  getUpdatedAt(): number;
  setUpdatedAt(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpdateReportWidgetsConfigResponse.AsObject;
  static toObject(includeInstance: boolean, msg: UpdateReportWidgetsConfigResponse): UpdateReportWidgetsConfigResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: UpdateReportWidgetsConfigResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpdateReportWidgetsConfigResponse;
  static deserializeBinaryFromReader(message: UpdateReportWidgetsConfigResponse, reader: jspb.BinaryReader): UpdateReportWidgetsConfigResponse;
}

export namespace UpdateReportWidgetsConfigResponse {
  export type AsObject = {
    updatedAt: number,
  }
}

export class UpdateReportReadmeRequest extends jspb.Message {
  getReportId(): string;
  setReportId(value: string): void;

  getMarkdown(): string;
  setMarkdown(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpdateReportReadmeRequest.AsObject;
  static toObject(includeInstance: boolean, msg: UpdateReportReadmeRequest): UpdateReportReadmeRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: UpdateReportReadmeRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpdateReportReadmeRequest;
  static deserializeBinaryFromReader(message: UpdateReportReadmeRequest, reader: jspb.BinaryReader): UpdateReportReadmeRequest;
}

export namespace UpdateReportReadmeRequest {
  export type AsObject = {
    reportId: string,
    markdown: string,
  }
}

export class UpdateReportReadmeResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpdateReportReadmeResponse.AsObject;
  static toObject(includeInstance: boolean, msg: UpdateReportReadmeResponse): UpdateReportReadmeResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: UpdateReportReadmeResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpdateReportReadmeResponse;
  static deserializeBinaryFromReader(message: UpdateReportReadmeResponse, reader: jspb.BinaryReader): UpdateReportReadmeResponse;
}

export namespace UpdateReportReadmeResponse {
  export type AsObject = {
  }
}

export class GetReportPropertiesRequest extends jspb.Message {
  getReportId(): string;
  setReportId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetReportPropertiesRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetReportPropertiesRequest): GetReportPropertiesRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetReportPropertiesRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetReportPropertiesRequest;
  static deserializeBinaryFromReader(message: GetReportPropertiesRequest, reader: jspb.BinaryReader): GetReportPropertiesRequest;
}

export namespace GetReportPropertiesRequest {
  export type AsObject = {
    reportId: string,
  }
}

export class GetReportPropertiesResponse extends jspb.Message {
  hasReport(): boolean;
  clearReport(): void;
  getReport(): Report | undefined;
  setReport(value?: Report): void;

  clearDatasetsList(): void;
  getDatasetsList(): Array<Dataset>;
  setDatasetsList(value: Array<Dataset>): void;
  addDatasets(value?: Dataset, index?: number): Dataset;

  clearQueriesList(): void;
  getQueriesList(): Array<Query>;
  setQueriesList(value: Array<Query>): void;
  addQueries(value?: Query, index?: number): Query;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetReportPropertiesResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetReportPropertiesResponse): GetReportPropertiesResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetReportPropertiesResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetReportPropertiesResponse;
  static deserializeBinaryFromReader(message: GetReportPropertiesResponse, reader: jspb.BinaryReader): GetReportPropertiesResponse;
}

export namespace GetReportPropertiesResponse {
  export type AsObject = {
    report?: Report.AsObject,
    datasetsList: Array<Dataset.AsObject>,
    queriesList: Array<Query.AsObject>,
  }
}

export class RunQueryRequest extends jspb.Message {
  getQueryId(): string;
  setQueryId(value: string): void;

  getQueryText(): string;
  setQueryText(value: string): void;

  clearQueryParamsList(): void;
  getQueryParamsList(): Array<QueryParam>;
  setQueryParamsList(value: Array<QueryParam>): void;
  addQueryParams(value?: QueryParam, index?: number): QueryParam;

  getQueryParamsValues(): string;
  setQueryParamsValues(value: string): void;

  getAcceptDuckdbExecution(): boolean;
  setAcceptDuckdbExecution(value: boolean): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RunQueryRequest.AsObject;
  static toObject(includeInstance: boolean, msg: RunQueryRequest): RunQueryRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: RunQueryRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RunQueryRequest;
  static deserializeBinaryFromReader(message: RunQueryRequest, reader: jspb.BinaryReader): RunQueryRequest;
}

export namespace RunQueryRequest {
  export type AsObject = {
    queryId: string,
    queryText: string,
    queryParamsList: Array<QueryParam.AsObject>,
    queryParamsValues: string,
    acceptDuckdbExecution: boolean,
  }
}

export class RunQueryResponse extends jspb.Message {
  hasQueryJob(): boolean;
  clearQueryJob(): void;
  getQueryJob(): QueryJob | undefined;
  setQueryJob(value?: QueryJob): void;

  getExecutionEngine(): QueryExecutionEngineMap[keyof QueryExecutionEngineMap];
  setExecutionEngine(value: QueryExecutionEngineMap[keyof QueryExecutionEngineMap]): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RunQueryResponse.AsObject;
  static toObject(includeInstance: boolean, msg: RunQueryResponse): RunQueryResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: RunQueryResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RunQueryResponse;
  static deserializeBinaryFromReader(message: RunQueryResponse, reader: jspb.BinaryReader): RunQueryResponse;
}

export namespace RunQueryResponse {
  export type AsObject = {
    queryJob?: QueryJob.AsObject,
    executionEngine: QueryExecutionEngineMap[keyof QueryExecutionEngineMap],
  }
}

export class PrepareDuckDBExecutionRequest extends jspb.Message {
  getQueryId(): string;
  setQueryId(value: string): void;

  getQueryParamsValues(): string;
  setQueryParamsValues(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PrepareDuckDBExecutionRequest.AsObject;
  static toObject(includeInstance: boolean, msg: PrepareDuckDBExecutionRequest): PrepareDuckDBExecutionRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: PrepareDuckDBExecutionRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PrepareDuckDBExecutionRequest;
  static deserializeBinaryFromReader(message: PrepareDuckDBExecutionRequest, reader: jspb.BinaryReader): PrepareDuckDBExecutionRequest;
}

export namespace PrepareDuckDBExecutionRequest {
  export type AsObject = {
    queryId: string,
    queryParamsValues: string,
  }
}

export class PrepareDuckDBExecutionResponse extends jspb.Message {
  hasQueryJob(): boolean;
  clearQueryJob(): void;
  getQueryJob(): QueryJob | undefined;
  setQueryJob(value?: QueryJob): void;

  hasDuckdbExecution(): boolean;
  clearDuckdbExecution(): void;
  getDuckdbExecution(): DuckDBExecution | undefined;
  setDuckdbExecution(value?: DuckDBExecution): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PrepareDuckDBExecutionResponse.AsObject;
  static toObject(includeInstance: boolean, msg: PrepareDuckDBExecutionResponse): PrepareDuckDBExecutionResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: PrepareDuckDBExecutionResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PrepareDuckDBExecutionResponse;
  static deserializeBinaryFromReader(message: PrepareDuckDBExecutionResponse, reader: jspb.BinaryReader): PrepareDuckDBExecutionResponse;
}

export namespace PrepareDuckDBExecutionResponse {
  export type AsObject = {
    queryJob?: QueryJob.AsObject,
    duckdbExecution?: DuckDBExecution.AsObject,
  }
}

export class DuckDBExecution extends jspb.Message {
  getDuckdbVersion(): string;
  setDuckdbVersion(value: string): void;

  clearSourcesList(): void;
  getSourcesList(): Array<DuckDBExecutionSource>;
  setSourcesList(value: Array<DuckDBExecutionSource>): void;
  addSources(value?: DuckDBExecutionSource, index?: number): DuckDBExecutionSource;

  clearStatementsList(): void;
  getStatementsList(): Array<DuckDBExecutionStatement>;
  setStatementsList(value: Array<DuckDBExecutionStatement>): void;
  addStatements(value?: DuckDBExecutionStatement, index?: number): DuckDBExecutionStatement;

  clearExtensionsList(): void;
  getExtensionsList(): Array<DuckDBExecutionExtension>;
  setExtensionsList(value: Array<DuckDBExecutionExtension>): void;
  addExtensions(value?: DuckDBExecutionExtension, index?: number): DuckDBExecutionExtension;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): DuckDBExecution.AsObject;
  static toObject(includeInstance: boolean, msg: DuckDBExecution): DuckDBExecution.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: DuckDBExecution, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): DuckDBExecution;
  static deserializeBinaryFromReader(message: DuckDBExecution, reader: jspb.BinaryReader): DuckDBExecution;
}

export namespace DuckDBExecution {
  export type AsObject = {
    duckdbVersion: string,
    sourcesList: Array<DuckDBExecutionSource.AsObject>,
    statementsList: Array<DuckDBExecutionStatement.AsObject>,
    extensionsList: Array<DuckDBExecutionExtension.AsObject>,
  }
}

export class DuckDBExecutionSource extends jspb.Message {
  getDatasetId(): string;
  setDatasetId(value: string): void;

  hasFileSourceId(): boolean;
  clearFileSourceId(): void;
  getFileSourceId(): string;
  setFileSourceId(value: string): void;

  hasQueryJobId(): boolean;
  clearQueryJobId(): void;
  getQueryJobId(): string;
  setQueryJobId(value: string): void;

  hasHttpSourceId(): boolean;
  clearHttpSourceId(): void;
  getHttpSourceId(): string;
  setHttpSourceId(value: string): void;

  getFileName(): string;
  setFileName(value: string): void;

  getUrlSql(): string;
  setUrlSql(value: string): void;

  getExtension$(): string;
  setExtension$(value: string): void;

  getRevisionCase(): DuckDBExecutionSource.RevisionCase;
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): DuckDBExecutionSource.AsObject;
  static toObject(includeInstance: boolean, msg: DuckDBExecutionSource): DuckDBExecutionSource.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: DuckDBExecutionSource, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): DuckDBExecutionSource;
  static deserializeBinaryFromReader(message: DuckDBExecutionSource, reader: jspb.BinaryReader): DuckDBExecutionSource;
}

export namespace DuckDBExecutionSource {
  export type AsObject = {
    datasetId: string,
    fileSourceId: string,
    queryJobId: string,
    httpSourceId: string,
    fileName: string,
    urlSql: string,
    extension: string,
  }

  export enum RevisionCase {
    REVISION_NOT_SET = 0,
    FILE_SOURCE_ID = 2,
    QUERY_JOB_ID = 3,
    HTTP_SOURCE_ID = 5,
  }
}

export class DuckDBExecutionStatement extends jspb.Message {
  getSql(): string;
  setSql(value: string): void;

  clearParametersList(): void;
  getParametersList(): Array<string>;
  setParametersList(value: Array<string>): void;
  addParameters(value: string, index?: number): string;

  clearHttpSourcesList(): void;
  getHttpSourcesList(): Array<DuckDBExecutionSource>;
  setHttpSourcesList(value: Array<DuckDBExecutionSource>): void;
  addHttpSources(value?: DuckDBExecutionSource, index?: number): DuckDBExecutionSource;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): DuckDBExecutionStatement.AsObject;
  static toObject(includeInstance: boolean, msg: DuckDBExecutionStatement): DuckDBExecutionStatement.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: DuckDBExecutionStatement, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): DuckDBExecutionStatement;
  static deserializeBinaryFromReader(message: DuckDBExecutionStatement, reader: jspb.BinaryReader): DuckDBExecutionStatement;
}

export namespace DuckDBExecutionStatement {
  export type AsObject = {
    sql: string,
    parametersList: Array<string>,
    httpSourcesList: Array<DuckDBExecutionSource.AsObject>,
  }
}

export class RunDuckDBQueryRequest extends jspb.Message {
  getQueryId(): string;
  setQueryId(value: string): void;

  getQueryText(): string;
  setQueryText(value: string): void;

  getQueryParamsValues(): string;
  setQueryParamsValues(value: string): void;

  getExpectedQuerySourceId(): string;
  setExpectedQuerySourceId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RunDuckDBQueryRequest.AsObject;
  static toObject(includeInstance: boolean, msg: RunDuckDBQueryRequest): RunDuckDBQueryRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: RunDuckDBQueryRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RunDuckDBQueryRequest;
  static deserializeBinaryFromReader(message: RunDuckDBQueryRequest, reader: jspb.BinaryReader): RunDuckDBQueryRequest;
}

export namespace RunDuckDBQueryRequest {
  export type AsObject = {
    queryId: string,
    queryText: string,
    queryParamsValues: string,
    expectedQuerySourceId: string,
  }
}

export class RunDuckDBQueryResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RunDuckDBQueryResponse.AsObject;
  static toObject(includeInstance: boolean, msg: RunDuckDBQueryResponse): RunDuckDBQueryResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: RunDuckDBQueryResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RunDuckDBQueryResponse;
  static deserializeBinaryFromReader(message: RunDuckDBQueryResponse, reader: jspb.BinaryReader): RunDuckDBQueryResponse;
}

export namespace RunDuckDBQueryResponse {
  export type AsObject = {
  }
}

export class UpdateQueryRequest extends jspb.Message {
  getQueryId(): string;
  setQueryId(value: string): void;

  getQueryText(): string;
  setQueryText(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpdateQueryRequest.AsObject;
  static toObject(includeInstance: boolean, msg: UpdateQueryRequest): UpdateQueryRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: UpdateQueryRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpdateQueryRequest;
  static deserializeBinaryFromReader(message: UpdateQueryRequest, reader: jspb.BinaryReader): UpdateQueryRequest;
}

export namespace UpdateQueryRequest {
  export type AsObject = {
    queryId: string,
    queryText: string,
  }
}

export class UpdateQueryResponse extends jspb.Message {
  getQueryId(): string;
  setQueryId(value: string): void;

  getUpdated(): boolean;
  setUpdated(value: boolean): void;

  hasDryRun(): boolean;
  clearDryRun(): void;
  getDryRun(): QueryDryRunResult | undefined;
  setDryRun(value?: QueryDryRunResult): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpdateQueryResponse.AsObject;
  static toObject(includeInstance: boolean, msg: UpdateQueryResponse): UpdateQueryResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: UpdateQueryResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpdateQueryResponse;
  static deserializeBinaryFromReader(message: UpdateQueryResponse, reader: jspb.BinaryReader): UpdateQueryResponse;
}

export namespace UpdateQueryResponse {
  export type AsObject = {
    queryId: string,
    updated: boolean,
    dryRun?: QueryDryRunResult.AsObject,
  }
}

export class QueryDryRunResult extends jspb.Message {
  getSupported(): boolean;
  setSupported(value: boolean): void;

  getValid(): boolean;
  setValid(value: boolean): void;

  getMessage(): string;
  setMessage(value: string): void;

  getEstimatedBytesProcessed(): number;
  setEstimatedBytesProcessed(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): QueryDryRunResult.AsObject;
  static toObject(includeInstance: boolean, msg: QueryDryRunResult): QueryDryRunResult.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: QueryDryRunResult, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): QueryDryRunResult;
  static deserializeBinaryFromReader(message: QueryDryRunResult, reader: jspb.BinaryReader): QueryDryRunResult;
}

export namespace QueryDryRunResult {
  export type AsObject = {
    supported: boolean,
    valid: boolean,
    message: string,
    estimatedBytesProcessed: number,
  }
}

export class UpdateDatasetNameRequest extends jspb.Message {
  getDatasetId(): string;
  setDatasetId(value: string): void;

  getName(): string;
  setName(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpdateDatasetNameRequest.AsObject;
  static toObject(includeInstance: boolean, msg: UpdateDatasetNameRequest): UpdateDatasetNameRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: UpdateDatasetNameRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpdateDatasetNameRequest;
  static deserializeBinaryFromReader(message: UpdateDatasetNameRequest, reader: jspb.BinaryReader): UpdateDatasetNameRequest;
}

export namespace UpdateDatasetNameRequest {
  export type AsObject = {
    datasetId: string,
    name: string,
  }
}

export class UpdateDatasetNameResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpdateDatasetNameResponse.AsObject;
  static toObject(includeInstance: boolean, msg: UpdateDatasetNameResponse): UpdateDatasetNameResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: UpdateDatasetNameResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpdateDatasetNameResponse;
  static deserializeBinaryFromReader(message: UpdateDatasetNameResponse, reader: jspb.BinaryReader): UpdateDatasetNameResponse;
}

export namespace UpdateDatasetNameResponse {
  export type AsObject = {
  }
}

export class CreateDatasetRequest extends jspb.Message {
  getReportId(): string;
  setReportId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateDatasetRequest.AsObject;
  static toObject(includeInstance: boolean, msg: CreateDatasetRequest): CreateDatasetRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CreateDatasetRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateDatasetRequest;
  static deserializeBinaryFromReader(message: CreateDatasetRequest, reader: jspb.BinaryReader): CreateDatasetRequest;
}

export namespace CreateDatasetRequest {
  export type AsObject = {
    reportId: string,
  }
}

export class CreateDatasetResponse extends jspb.Message {
  getId(): string;
  setId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateDatasetResponse.AsObject;
  static toObject(includeInstance: boolean, msg: CreateDatasetResponse): CreateDatasetResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CreateDatasetResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateDatasetResponse;
  static deserializeBinaryFromReader(message: CreateDatasetResponse, reader: jspb.BinaryReader): CreateDatasetResponse;
}

export namespace CreateDatasetResponse {
  export type AsObject = {
    id: string,
  }
}

export class CreateFileRequest extends jspb.Message {
  getDatasetId(): string;
  setDatasetId(value: string): void;

  getConnectionId(): string;
  setConnectionId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateFileRequest.AsObject;
  static toObject(includeInstance: boolean, msg: CreateFileRequest): CreateFileRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CreateFileRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateFileRequest;
  static deserializeBinaryFromReader(message: CreateFileRequest, reader: jspb.BinaryReader): CreateFileRequest;
}

export namespace CreateFileRequest {
  export type AsObject = {
    datasetId: string,
    connectionId: string,
  }
}

export class CreateFileResponse extends jspb.Message {
  getFileId(): string;
  setFileId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateFileResponse.AsObject;
  static toObject(includeInstance: boolean, msg: CreateFileResponse): CreateFileResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CreateFileResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateFileResponse;
  static deserializeBinaryFromReader(message: CreateFileResponse, reader: jspb.BinaryReader): CreateFileResponse;
}

export namespace CreateFileResponse {
  export type AsObject = {
    fileId: string,
  }
}

export class ReplaceFileRequest extends jspb.Message {
  getDatasetId(): string;
  setDatasetId(value: string): void;

  getConnectionId(): string;
  setConnectionId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ReplaceFileRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ReplaceFileRequest): ReplaceFileRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ReplaceFileRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ReplaceFileRequest;
  static deserializeBinaryFromReader(message: ReplaceFileRequest, reader: jspb.BinaryReader): ReplaceFileRequest;
}

export namespace ReplaceFileRequest {
  export type AsObject = {
    datasetId: string,
    connectionId: string,
  }
}

export class ReplaceFileResponse extends jspb.Message {
  getFileId(): string;
  setFileId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ReplaceFileResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ReplaceFileResponse): ReplaceFileResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ReplaceFileResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ReplaceFileResponse;
  static deserializeBinaryFromReader(message: ReplaceFileResponse, reader: jspb.BinaryReader): ReplaceFileResponse;
}

export namespace ReplaceFileResponse {
  export type AsObject = {
    fileId: string,
  }
}

export class UploadHeader extends jspb.Message {
  getKey(): string;
  setKey(value: string): void;

  getValue(): string;
  setValue(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UploadHeader.AsObject;
  static toObject(includeInstance: boolean, msg: UploadHeader): UploadHeader.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: UploadHeader, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UploadHeader;
  static deserializeBinaryFromReader(message: UploadHeader, reader: jspb.BinaryReader): UploadHeader;
}

export namespace UploadHeader {
  export type AsObject = {
    key: string,
    value: string,
  }
}

export class CreateFileUploadSessionRequest extends jspb.Message {
  getName(): string;
  setName(value: string): void;

  getMimeType(): string;
  setMimeType(value: string): void;

  getTotalSize(): number;
  setTotalSize(value: number): void;

  getFileId(): string;
  setFileId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateFileUploadSessionRequest.AsObject;
  static toObject(includeInstance: boolean, msg: CreateFileUploadSessionRequest): CreateFileUploadSessionRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CreateFileUploadSessionRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateFileUploadSessionRequest;
  static deserializeBinaryFromReader(message: CreateFileUploadSessionRequest, reader: jspb.BinaryReader): CreateFileUploadSessionRequest;
}

export namespace CreateFileUploadSessionRequest {
  export type AsObject = {
    name: string,
    mimeType: string,
    totalSize: number,
    fileId: string,
  }
}

export class CreateFileUploadSessionResponse extends jspb.Message {
  getUploadSessionId(): string;
  setUploadSessionId(value: string): void;

  getMaxPartSize(): number;
  setMaxPartSize(value: number): void;

  getUploadPartEndpoint(): string;
  setUploadPartEndpoint(value: string): void;

  clearRequiredHeadersList(): void;
  getRequiredHeadersList(): Array<UploadHeader>;
  setRequiredHeadersList(value: Array<UploadHeader>): void;
  addRequiredHeaders(value?: UploadHeader, index?: number): UploadHeader;

  getExpiresIn(): number;
  setExpiresIn(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateFileUploadSessionResponse.AsObject;
  static toObject(includeInstance: boolean, msg: CreateFileUploadSessionResponse): CreateFileUploadSessionResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CreateFileUploadSessionResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateFileUploadSessionResponse;
  static deserializeBinaryFromReader(message: CreateFileUploadSessionResponse, reader: jspb.BinaryReader): CreateFileUploadSessionResponse;
}

export namespace CreateFileUploadSessionResponse {
  export type AsObject = {
    uploadSessionId: string,
    maxPartSize: number,
    uploadPartEndpoint: string,
    requiredHeadersList: Array<UploadHeader.AsObject>,
    expiresIn: number,
  }
}

export class GetFileUploadPartResponse extends jspb.Message {
  getPartNumber(): number;
  setPartNumber(value: number): void;

  getTargetUrl(): string;
  setTargetUrl(value: string): void;

  getHttpMethod(): string;
  setHttpMethod(value: string): void;

  clearRequiredHeadersList(): void;
  getRequiredHeadersList(): Array<UploadHeader>;
  setRequiredHeadersList(value: Array<UploadHeader>): void;
  addRequiredHeaders(value?: UploadHeader, index?: number): UploadHeader;

  getPartSize(): number;
  setPartSize(value: number): void;

  getExpiresIn(): number;
  setExpiresIn(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetFileUploadPartResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetFileUploadPartResponse): GetFileUploadPartResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetFileUploadPartResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetFileUploadPartResponse;
  static deserializeBinaryFromReader(message: GetFileUploadPartResponse, reader: jspb.BinaryReader): GetFileUploadPartResponse;
}

export namespace GetFileUploadPartResponse {
  export type AsObject = {
    partNumber: number,
    targetUrl: string,
    httpMethod: string,
    requiredHeadersList: Array<UploadHeader.AsObject>,
    partSize: number,
    expiresIn: number,
  }
}

export class FileUploadPartManifestItem extends jspb.Message {
  getPartNumber(): number;
  setPartNumber(value: number): void;

  getEtag(): string;
  setEtag(value: string): void;

  getSize(): number;
  setSize(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): FileUploadPartManifestItem.AsObject;
  static toObject(includeInstance: boolean, msg: FileUploadPartManifestItem): FileUploadPartManifestItem.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: FileUploadPartManifestItem, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): FileUploadPartManifestItem;
  static deserializeBinaryFromReader(message: FileUploadPartManifestItem, reader: jspb.BinaryReader): FileUploadPartManifestItem;
}

export namespace FileUploadPartManifestItem {
  export type AsObject = {
    partNumber: number,
    etag: string,
    size: number,
  }
}

export class CompleteFileUploadSessionRequest extends jspb.Message {
  clearPartsList(): void;
  getPartsList(): Array<FileUploadPartManifestItem>;
  setPartsList(value: Array<FileUploadPartManifestItem>): void;
  addParts(value?: FileUploadPartManifestItem, index?: number): FileUploadPartManifestItem;

  getTotalSize(): number;
  setTotalSize(value: number): void;

  getFileId(): string;
  setFileId(value: string): void;

  getUploadSessionId(): string;
  setUploadSessionId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CompleteFileUploadSessionRequest.AsObject;
  static toObject(includeInstance: boolean, msg: CompleteFileUploadSessionRequest): CompleteFileUploadSessionRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CompleteFileUploadSessionRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CompleteFileUploadSessionRequest;
  static deserializeBinaryFromReader(message: CompleteFileUploadSessionRequest, reader: jspb.BinaryReader): CompleteFileUploadSessionRequest;
}

export namespace CompleteFileUploadSessionRequest {
  export type AsObject = {
    partsList: Array<FileUploadPartManifestItem.AsObject>,
    totalSize: number,
    fileId: string,
    uploadSessionId: string,
  }
}

export class CompleteFileUploadSessionResponse extends jspb.Message {
  getStatus(): string;
  setStatus(value: string): void;

  getFileId(): string;
  setFileId(value: string): void;

  getSourceId(): string;
  setSourceId(value: string): void;

  getSize(): number;
  setSize(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CompleteFileUploadSessionResponse.AsObject;
  static toObject(includeInstance: boolean, msg: CompleteFileUploadSessionResponse): CompleteFileUploadSessionResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CompleteFileUploadSessionResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CompleteFileUploadSessionResponse;
  static deserializeBinaryFromReader(message: CompleteFileUploadSessionResponse, reader: jspb.BinaryReader): CompleteFileUploadSessionResponse;
}

export namespace CompleteFileUploadSessionResponse {
  export type AsObject = {
    status: string,
    fileId: string,
    sourceId: string,
    size: number,
  }
}

export class AbortFileUploadSessionRequest extends jspb.Message {
  getFileId(): string;
  setFileId(value: string): void;

  getUploadSessionId(): string;
  setUploadSessionId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AbortFileUploadSessionRequest.AsObject;
  static toObject(includeInstance: boolean, msg: AbortFileUploadSessionRequest): AbortFileUploadSessionRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: AbortFileUploadSessionRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AbortFileUploadSessionRequest;
  static deserializeBinaryFromReader(message: AbortFileUploadSessionRequest, reader: jspb.BinaryReader): AbortFileUploadSessionRequest;
}

export namespace AbortFileUploadSessionRequest {
  export type AsObject = {
    fileId: string,
    uploadSessionId: string,
  }
}

export class AbortFileUploadSessionResponse extends jspb.Message {
  getStatus(): string;
  setStatus(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AbortFileUploadSessionResponse.AsObject;
  static toObject(includeInstance: boolean, msg: AbortFileUploadSessionResponse): AbortFileUploadSessionResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: AbortFileUploadSessionResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AbortFileUploadSessionResponse;
  static deserializeBinaryFromReader(message: AbortFileUploadSessionResponse, reader: jspb.BinaryReader): AbortFileUploadSessionResponse;
}

export namespace AbortFileUploadSessionResponse {
  export type AsObject = {
    status: string,
  }
}

export class CreateQueryRequest extends jspb.Message {
  getDatasetId(): string;
  setDatasetId(value: string): void;

  getConnectionId(): string;
  setConnectionId(value: string): void;

  getExecutionEngine(): QueryExecutionEngineMap[keyof QueryExecutionEngineMap];
  setExecutionEngine(value: QueryExecutionEngineMap[keyof QueryExecutionEngineMap]): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateQueryRequest.AsObject;
  static toObject(includeInstance: boolean, msg: CreateQueryRequest): CreateQueryRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CreateQueryRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateQueryRequest;
  static deserializeBinaryFromReader(message: CreateQueryRequest, reader: jspb.BinaryReader): CreateQueryRequest;
}

export namespace CreateQueryRequest {
  export type AsObject = {
    datasetId: string,
    connectionId: string,
    executionEngine: QueryExecutionEngineMap[keyof QueryExecutionEngineMap],
  }
}

export class CreateQueryResponse extends jspb.Message {
  getDatasetId(): string;
  setDatasetId(value: string): void;

  getQueryId(): string;
  setQueryId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateQueryResponse.AsObject;
  static toObject(includeInstance: boolean, msg: CreateQueryResponse): CreateQueryResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CreateQueryResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateQueryResponse;
  static deserializeBinaryFromReader(message: CreateQueryResponse, reader: jspb.BinaryReader): CreateQueryResponse;
}

export namespace CreateQueryResponse {
  export type AsObject = {
    datasetId: string,
    queryId: string,
  }
}

export class ReportStreamRequest extends jspb.Message {
  hasReport(): boolean;
  clearReport(): void;
  getReport(): Report | undefined;
  setReport(value?: Report): void;

  hasStreamOptions(): boolean;
  clearStreamOptions(): void;
  getStreamOptions(): StreamOptions | undefined;
  setStreamOptions(value?: StreamOptions): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ReportStreamRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ReportStreamRequest): ReportStreamRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ReportStreamRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ReportStreamRequest;
  static deserializeBinaryFromReader(message: ReportStreamRequest, reader: jspb.BinaryReader): ReportStreamRequest;
}

export namespace ReportStreamRequest {
  export type AsObject = {
    report?: Report.AsObject,
    streamOptions?: StreamOptions.AsObject,
  }
}

export class ReportStreamResponse extends jspb.Message {
  hasReport(): boolean;
  clearReport(): void;
  getReport(): Report | undefined;
  setReport(value?: Report): void;

  clearQueriesList(): void;
  getQueriesList(): Array<Query>;
  setQueriesList(value: Array<Query>): void;
  addQueries(value?: Query, index?: number): Query;

  hasStreamOptions(): boolean;
  clearStreamOptions(): void;
  getStreamOptions(): StreamOptions | undefined;
  setStreamOptions(value?: StreamOptions): void;

  clearDatasetsList(): void;
  getDatasetsList(): Array<Dataset>;
  setDatasetsList(value: Array<Dataset>): void;
  addDatasets(value?: Dataset, index?: number): Dataset;

  clearFilesList(): void;
  getFilesList(): Array<File>;
  setFilesList(value: Array<File>): void;
  addFiles(value?: File, index?: number): File;

  clearQueryJobsList(): void;
  getQueryJobsList(): Array<QueryJob>;
  setQueryJobsList(value: Array<QueryJob>): void;
  addQueryJobs(value?: QueryJob, index?: number): QueryJob;

  clearDirectAccessEmailsList(): void;
  getDirectAccessEmailsList(): Array<string>;
  setDirectAccessEmailsList(value: Array<string>): void;
  addDirectAccessEmails(value: string, index?: number): string;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ReportStreamResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ReportStreamResponse): ReportStreamResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ReportStreamResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ReportStreamResponse;
  static deserializeBinaryFromReader(message: ReportStreamResponse, reader: jspb.BinaryReader): ReportStreamResponse;
}

export namespace ReportStreamResponse {
  export type AsObject = {
    report?: Report.AsObject,
    queriesList: Array<Query.AsObject>,
    streamOptions?: StreamOptions.AsObject,
    datasetsList: Array<Dataset.AsObject>,
    filesList: Array<File.AsObject>,
    queryJobsList: Array<QueryJob.AsObject>,
    directAccessEmailsList: Array<string>,
  }
}

export class ForkReportRequest extends jspb.Message {
  getReportId(): string;
  setReportId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ForkReportRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ForkReportRequest): ForkReportRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ForkReportRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ForkReportRequest;
  static deserializeBinaryFromReader(message: ForkReportRequest, reader: jspb.BinaryReader): ForkReportRequest;
}

export namespace ForkReportRequest {
  export type AsObject = {
    reportId: string,
  }
}

export class ForkReportResponse extends jspb.Message {
  getReportId(): string;
  setReportId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ForkReportResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ForkReportResponse): ForkReportResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ForkReportResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ForkReportResponse;
  static deserializeBinaryFromReader(message: ForkReportResponse, reader: jspb.BinaryReader): ForkReportResponse;
}

export namespace ForkReportResponse {
  export type AsObject = {
    reportId: string,
  }
}

export class CreateReportRequest extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateReportRequest.AsObject;
  static toObject(includeInstance: boolean, msg: CreateReportRequest): CreateReportRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CreateReportRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateReportRequest;
  static deserializeBinaryFromReader(message: CreateReportRequest, reader: jspb.BinaryReader): CreateReportRequest;
}

export namespace CreateReportRequest {
  export type AsObject = {
  }
}

export class CreateReportResponse extends jspb.Message {
  hasReport(): boolean;
  clearReport(): void;
  getReport(): Report | undefined;
  setReport(value?: Report): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateReportResponse.AsObject;
  static toObject(includeInstance: boolean, msg: CreateReportResponse): CreateReportResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CreateReportResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateReportResponse;
  static deserializeBinaryFromReader(message: CreateReportResponse, reader: jspb.BinaryReader): CreateReportResponse;
}

export namespace CreateReportResponse {
  export type AsObject = {
    report?: Report.AsObject,
  }
}

export class QueryParam extends jspb.Message {
  getName(): string;
  setName(value: string): void;

  getLabel(): string;
  setLabel(value: string): void;

  getType(): QueryParam.TypeMap[keyof QueryParam.TypeMap];
  setType(value: QueryParam.TypeMap[keyof QueryParam.TypeMap]): void;

  getDefaultValue(): string;
  setDefaultValue(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): QueryParam.AsObject;
  static toObject(includeInstance: boolean, msg: QueryParam): QueryParam.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: QueryParam, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): QueryParam;
  static deserializeBinaryFromReader(message: QueryParam, reader: jspb.BinaryReader): QueryParam;
}

export namespace QueryParam {
  export type AsObject = {
    name: string,
    label: string,
    type: QueryParam.TypeMap[keyof QueryParam.TypeMap],
    defaultValue: string,
  }

  export interface TypeMap {
    TYPE_UNSPECIFIED: 0;
    TYPE_STRING: 1;
  }

  export const Type: TypeMap;
}

export class DuckDBExecutionExtension extends jspb.Message {
  getName(): string;
  setName(value: string): void;

  getRepository(): string;
  setRepository(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): DuckDBExecutionExtension.AsObject;
  static toObject(includeInstance: boolean, msg: DuckDBExecutionExtension): DuckDBExecutionExtension.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: DuckDBExecutionExtension, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): DuckDBExecutionExtension;
  static deserializeBinaryFromReader(message: DuckDBExecutionExtension, reader: jspb.BinaryReader): DuckDBExecutionExtension;
}

export namespace DuckDBExecutionExtension {
  export type AsObject = {
    name: string,
    repository: string,
  }
}

export class DeleteWorkspaceRequest extends jspb.Message {
  getWorkspaceId(): string;
  setWorkspaceId(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): DeleteWorkspaceRequest.AsObject;
  static toObject(includeInstance: boolean, msg: DeleteWorkspaceRequest): DeleteWorkspaceRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: DeleteWorkspaceRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): DeleteWorkspaceRequest;
  static deserializeBinaryFromReader(message: DeleteWorkspaceRequest, reader: jspb.BinaryReader): DeleteWorkspaceRequest;
}

export namespace DeleteWorkspaceRequest {
  export type AsObject = {
    workspaceId: string,
  }
}

export class DeleteWorkspaceResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): DeleteWorkspaceResponse.AsObject;
  static toObject(includeInstance: boolean, msg: DeleteWorkspaceResponse): DeleteWorkspaceResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: DeleteWorkspaceResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): DeleteWorkspaceResponse;
  static deserializeBinaryFromReader(message: DeleteWorkspaceResponse, reader: jspb.BinaryReader): DeleteWorkspaceResponse;
}

export namespace DeleteWorkspaceResponse {
  export type AsObject = {
  }
}

export class RequestEmailLinkRequest extends jspb.Message {
  getEmail(): string;
  setEmail(value: string): void;

  getNext(): string;
  setNext(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RequestEmailLinkRequest.AsObject;
  static toObject(includeInstance: boolean, msg: RequestEmailLinkRequest): RequestEmailLinkRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: RequestEmailLinkRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RequestEmailLinkRequest;
  static deserializeBinaryFromReader(message: RequestEmailLinkRequest, reader: jspb.BinaryReader): RequestEmailLinkRequest;
}

export namespace RequestEmailLinkRequest {
  export type AsObject = {
    email: string,
    next: string,
  }
}

export class RequestEmailLinkResponse extends jspb.Message {
  getResendAfterSeconds(): number;
  setResendAfterSeconds(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RequestEmailLinkResponse.AsObject;
  static toObject(includeInstance: boolean, msg: RequestEmailLinkResponse): RequestEmailLinkResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: RequestEmailLinkResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RequestEmailLinkResponse;
  static deserializeBinaryFromReader(message: RequestEmailLinkResponse, reader: jspb.BinaryReader): RequestEmailLinkResponse;
}

export namespace RequestEmailLinkResponse {
  export type AsObject = {
    resendAfterSeconds: number,
  }
}

export class SignInWithEmailLinkRequest extends jspb.Message {
  getLinkToken(): string;
  setLinkToken(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): SignInWithEmailLinkRequest.AsObject;
  static toObject(includeInstance: boolean, msg: SignInWithEmailLinkRequest): SignInWithEmailLinkRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: SignInWithEmailLinkRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): SignInWithEmailLinkRequest;
  static deserializeBinaryFromReader(message: SignInWithEmailLinkRequest, reader: jspb.BinaryReader): SignInWithEmailLinkRequest;
}

export namespace SignInWithEmailLinkRequest {
  export type AsObject = {
    linkToken: string,
  }
}

export class SignInWithEmailLinkResponse extends jspb.Message {
  getSessionToken(): string;
  setSessionToken(value: string): void;

  getEmail(): string;
  setEmail(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): SignInWithEmailLinkResponse.AsObject;
  static toObject(includeInstance: boolean, msg: SignInWithEmailLinkResponse): SignInWithEmailLinkResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: SignInWithEmailLinkResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): SignInWithEmailLinkResponse;
  static deserializeBinaryFromReader(message: SignInWithEmailLinkResponse, reader: jspb.BinaryReader): SignInWithEmailLinkResponse;
}

export namespace SignInWithEmailLinkResponse {
  export type AsObject = {
    sessionToken: string,
    email: string,
  }
}

export class SignOutEmailSessionRequest extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): SignOutEmailSessionRequest.AsObject;
  static toObject(includeInstance: boolean, msg: SignOutEmailSessionRequest): SignOutEmailSessionRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: SignOutEmailSessionRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): SignOutEmailSessionRequest;
  static deserializeBinaryFromReader(message: SignOutEmailSessionRequest, reader: jspb.BinaryReader): SignOutEmailSessionRequest;
}

export namespace SignOutEmailSessionRequest {
  export type AsObject = {
  }
}

export class SignOutEmailSessionResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): SignOutEmailSessionResponse.AsObject;
  static toObject(includeInstance: boolean, msg: SignOutEmailSessionResponse): SignOutEmailSessionResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: SignOutEmailSessionResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): SignOutEmailSessionResponse;
  static deserializeBinaryFromReader(message: SignOutEmailSessionResponse, reader: jspb.BinaryReader): SignOutEmailSessionResponse;
}

export namespace SignOutEmailSessionResponse {
  export type AsObject = {
  }
}

export interface UserStatusMap {
  USER_STATUS_UNSPECIFIED: 0;
  USER_STATUS_PENDING: 1;
  USER_STATUS_ACTIVE: 2;
  USER_STATUS_REMOVED: 3;
  USER_STATUS_REJECTED: 4;
}

export const UserStatus: UserStatusMap;

export interface UserRoleMap {
  ROLE_UNSPECIFIED: 0;
  ROLE_ADMIN: 1;
  ROLE_EDITOR: 2;
  ROLE_VIEWER: 3;
}

export const UserRole: UserRoleMap;

export interface PlanTypeMap {
  TYPE_UNSPECIFIED: 0;
  TYPE_PERSONAL: 1;
  TYPE_TEAM: 2;
  TYPE_GROW: 3;
  TYPE_MAX: 4;
  TYPE_SELF_HOSTED: 5;
  TYPE_TRIAL: 6;
  TYPE_COMMUNITY: 7;
  TYPE_PREMIUM: 8;
}

export const PlanType: PlanTypeMap;

export interface ConnectionTypeMap {
  CONNECTION_TYPE_UNSPECIFIED: 0;
  CONNECTION_TYPE_BIGQUERY: 1;
  CONNECTION_TYPE_SNOWFLAKE: 2;
  CONNECTION_TYPE_WHEROBOTS: 3;
  CONNECTION_TYPE_ATHENA: 4;
  CONNECTION_TYPE_POSTGRES: 5;
  CONNECTION_TYPE_CLICKHOUSE: 6;
  CONNECTION_TYPE_LOCAL: 7;
  CONNECTION_TYPE_HTTP: 8;
}

export const ConnectionType: ConnectionTypeMap;

export interface QueryExecutionEngineMap {
  QUERY_EXECUTION_ENGINE_UNSPECIFIED: 0;
  QUERY_EXECUTION_ENGINE_CONNECTION: 1;
  QUERY_EXECUTION_ENGINE_DUCKDB: 2;
}

export const QueryExecutionEngine: QueryExecutionEngineMap;

