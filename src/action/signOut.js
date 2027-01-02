"use strict";

import { SIGN_OUT_MESSAGE } from "../messages";
import { removeAccessToken } from "../configuration";

export default function signOutAction() {
  const message = SIGN_OUT_MESSAGE;

  removeAccessToken();

  console.log(message);
}
