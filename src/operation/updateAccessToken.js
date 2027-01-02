"use strict";

import { updateAccessToken } from "../configuration";

export default function updateAccessTokenOperation(proceed, abort, context) {
  const { accessToken } = context;

  if (accessToken !== null) {
    updateAccessToken(accessToken);
  }

  proceed();
}
