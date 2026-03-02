import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface Settings {
    musicEnabled: boolean;
}
export interface Content {
    id: string;
    music?: ExternalBlob;
    text: string;
    image?: ExternalBlob;
}
export interface backendInterface {
    addContent(id: string, text: string, image: ExternalBlob | null): Promise<void>;
    deleteContent(id: string): Promise<void>;
    getAllContent(): Promise<Array<Content>>;
    getContent(id: string): Promise<Content | null>;
    getSettings(): Promise<Settings>;
    toggleMusic(): Promise<boolean>;
    updateImage(id: string, newImage: ExternalBlob): Promise<void>;
    updateMusic(id: string, newMusic: ExternalBlob): Promise<void>;
    updateText(id: string, newText: string): Promise<void>;
}
