"use strict";

import { HOST_URL } from "../constants";
import { VERSION_5_0 } from "../versions";

export function migrateConfigurationToVersion_5_0(configuration) {
  const { hostURL } = configuration,
        version = VERSION_5_0,
        host = hostURL, ///
        identityToken = null;

  delete configuration[HOST_URL];

  Object.assign(configuration, {
    version,
    host,
    identityToken
  });

  return configuration;
}
