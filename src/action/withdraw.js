"use strict";

import withdrawOperation from "../operation/withdraw";
import getAccessTokenOperation from "../operation/getAccessToken";
import areYouSurePromptOperation from "../operation/prompt/areYouSure";
import releaseNamePromptOperation from "../operation/prompt/releaseName";

import { executeOperations } from "../utilities/operation";
import { FAILED_WITHDRAW_MESSAGE, SUCCESSFUL_WITHDRAW_MESSAGE } from "../messages";

export default function withdrawAction(releaseName) {
  const password = null,
        operations = [
          getAccessTokenOperation,
          releaseNamePromptOperation,
          areYouSurePromptOperation,
          withdrawOperation
        ],
        context = {
          password,
          releaseName
        };

  executeOperations(operations, (completed) => {
    const success = completed,  ///
          message = success ?
                      SUCCESSFUL_WITHDRAW_MESSAGE :
                        FAILED_WITHDRAW_MESSAGE;

    console.log(message);
  }, context);
}
