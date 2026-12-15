import type { Settings } from './bridge.js';
interface Entry {
    options: {
        id: string;
        name?: string;
    };
    /** Cordis 4 exposes the resolved live config as `effectiveConfig`; `config` is the older name. */
    fiber?: {
        config?: unknown;
        effectiveConfig?: unknown;
    };
}
export interface ConfigurationEditor {
    entries(): Entry[];
    configuration(): Array<{
        entry: Entry;
        inherited: Record<string, unknown>;
        override: Record<string, unknown>;
    }>;
    edit(entry: Entry, change: (current: Record<string, unknown>, inherited: Record<string, unknown>) => Record<string, unknown>): Promise<void>;
}
/** Ordinary configuration must use Loader reconciliation, not volatile-only SettingsForms. */
export declare function createConfigurationSettings(editor: ConfigurationEditor, pluginName: string): Settings;
export {};
