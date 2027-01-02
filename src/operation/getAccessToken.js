"use strict";

import { retrieveAccessToken } from "../configuration";

export default function getAccessTokenOperation(proceed, abort, context) {
  const accessToken = retrieveAccessToken();

  if (!accessToken) {
    abort();

    return;
  }

  Object.assign(context, {
    accessToken
  });

  proceed();
}
