"use strict";

import createAccountOperation from "../operation/createAccount";
import passwordPromptOperation from "../operation/prompt/password";
import usernamePromptOperation from "../operation/prompt/username";
import updateAccessTokenOperation from "../operation/updateAccessToken";
import emailAddressPromptOperation from "../operation/prompt/emailAddress";

import { executeOperations } from "../utilities/operation";

export default function createAccountAction(emailAddress) {
  const username = null,
        password = null,
        operations = [
          emailAddressPromptOperation,
          usernamePromptOperation,
          passwordPromptOperation,
          createAccountOperation,
          updateAccessTokenOperation
        ],
        context = {
          emailAddress,
          username,
          password
        };

  executeOperations(operations, (completed) => {
    const { message } = context;

    console.log(message);
  }, context);
}
