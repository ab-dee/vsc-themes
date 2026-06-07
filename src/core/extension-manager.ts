import {extensions, workspace, window, Uri, ExtensionContext} from 'vscode';
import {posix} from 'path';
import {CONFIG_FILE_NAME, USER_CONFIG_FILE_NAME, MATERIAL_THEME_EXT_ID} from '../env';

type AbMaterialConfig = {
  accents: Record<string, string>;
  accentsProperties: Record<string, {alpha: number; value: null }>;
  changelog?: { lastversion?: string };
};

type PackageJSON = {
  version: string;
  contributes: {
    themes: Array<{
      label: string;
    }>;
  };
};

export interface IExtensionManager {
  init: (context: ExtensionContext) => Promise<void>;
  getPackageJSON: () => PackageJSON;
  getConfig: () => AbMaterialConfig;
  updateConfig: (config: Partial<AbMaterialConfig>) => Promise<void>;
  VERSION_KEY: string;
}

class ExtensionManager implements IExtensionManager {
  get VERSION_KEY() {
    return 'ab-material.version';
  }

  private _configFileUri: Uri | undefined;
  private _userConfigFileUri: Uri | undefined;
  private configJSON: AbMaterialConfig;

  private get configFileUri(): Uri {
    if (!this._configFileUri) {
      const ext = extensions.getExtension(MATERIAL_THEME_EXT_ID);
      if (!ext) throw new Error(`Extension ${MATERIAL_THEME_EXT_ID} not found`);
      const base = Uri.file(ext.extensionPath);
      this._configFileUri = base.with({path: posix.join(base.path, CONFIG_FILE_NAME)});
    }
    return this._configFileUri;
  }

  private get userConfigFileUri(): Uri {
    if (!this._userConfigFileUri) {
      const ext = extensions.getExtension(MATERIAL_THEME_EXT_ID);
      if (!ext) throw new Error(`Extension ${MATERIAL_THEME_EXT_ID} not found`);
      const base = Uri.file(ext.extensionPath);
      this._userConfigFileUri = base.with({path: posix.join(base.path, USER_CONFIG_FILE_NAME)});
    }
    return this._userConfigFileUri;
  }

  constructor() {}

  getPackageJSON(): PackageJSON {
    return extensions.getExtension(MATERIAL_THEME_EXT_ID).packageJSON;
  }

  getConfig(): AbMaterialConfig {
    return this.configJSON;
  }

  async updateConfig(config: Partial<AbMaterialConfig>): Promise<void> {
    const newConfig = {...this.configJSON, ...config};
    await workspace.fs.writeFile(this.configFileUri, Buffer.from(JSON.stringify(newConfig), 'utf-8'));
  }

  async init(context: ExtensionContext): Promise<void> {
    try {
      const packageJSON = this.getPackageJSON();

      // Load configuration
      const configBuffer = await workspace.fs.readFile(this.configFileUri);
      const configContent = Buffer.from(configBuffer).toString('utf8');
      this.configJSON = JSON.parse(configContent) as AbMaterialConfig;

      // Update version in user config
      const userConfigUpdate = {...this.configJSON, changelog: {lastversion: packageJSON.version}};
      await workspace.fs.writeFile(
        this.userConfigFileUri,
        Buffer.from(JSON.stringify(userConfigUpdate), 'utf-8')
      );

      // Store version in global state
      await context.globalState.update(this.VERSION_KEY, packageJSON.version);
    } catch (error) {
      this.configJSON = {accentsProperties: {}, accents: {}};
      await window
        .showErrorMessage(`AB Material: there was an error while loading the configuration. Please retry or open an issue: ${String(error)}`);
    }
  }
}

export const extensionManager = new ExtensionManager();
