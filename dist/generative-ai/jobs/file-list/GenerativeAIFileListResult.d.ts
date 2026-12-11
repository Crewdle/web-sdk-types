import { GenerativeAIJobType } from '../../GenerativeAIJobType';
import { IGenerativeAIJobResult } from '../../job/GenerativeAIJobResult';
import type { IGenerativeAIFileAttributes } from '../../rag/GenerativeAIRagConnector';
/**
 * The AI file Interface
 * Represents a file in the AI file list.
 * @category AI
 */
export interface IGenerativeAIFile {
    /**
     * The file name.
     */
    name: string;
    /**
     * The file id.
     */
    id: string;
    /**
     * The file status.
     */
    status: string;
    /**
     * The number of chunks stored for the file, when known.
     */
    chunkCount?: number;
    /**
     * A short error code when the last ingest of the file failed (status 'failed').
     */
    error?: string;
    /**
     * When the file's state last changed (ms since epoch), when known.
     */
    updatedAt?: number;
    /**
     * The attributes stored with the file, when it has any.
     */
    attributes?: IGenerativeAIFileAttributes;
}
/**
 * The AI file list result Interface
 * Represents the result of an AI file list.
 * @category AI
 */
export interface IGenerativeAIFileListResult extends IGenerativeAIJobResult {
    /**
     * The file list AI job type.
     */
    type: GenerativeAIJobType.FileList;
    /**
     * The list of files.
     */
    files: IGenerativeAIFile[];
}
