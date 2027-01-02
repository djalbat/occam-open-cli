"use strict";

import { VERSION_7_0 } from "../versions";
import { DEFAULT_HOST, DEFAULT_SHELL_COMMANDS } from "../defaults";

export function createConfiguration() {
  const version = VERSION_7_0,
        host = DEFAULT_HOST,
        options = {},
        accessToken = null,
        shellCommands = DEFAULT_SHELL_COMMANDS,
        configuration = {
          version,
          host,
          options,
          accessToken,
          shellCommands
        };

  return configuration;
}

export function migrateConfigurationToVersion_7_0(configuration) {
  const version = VERSION_7_0,
        accessToken = null;

  delete configuration.identityToken;

  Object.assign(configuration, {
    version,
    accessToken
  });

  return configuration;
}
