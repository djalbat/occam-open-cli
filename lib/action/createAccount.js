"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return createAccountAction;
    }
});
const _createAccount = /*#__PURE__*/ _interop_require_default(require("../operation/createAccount"));
const _password = /*#__PURE__*/ _interop_require_default(require("../operation/prompt/password"));
const _username = /*#__PURE__*/ _interop_require_default(require("../operation/prompt/username"));
const _updateAccessToken = /*#__PURE__*/ _interop_require_default(require("../operation/updateAccessToken"));
const _emailAddress = /*#__PURE__*/ _interop_require_default(require("../operation/prompt/emailAddress"));
const _operation = require("../utilities/operation");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
function createAccountAction(emailAddress) {
    const username = null, password = null, operations = [
        _emailAddress.default,
        _username.default,
        _password.default,
        _createAccount.default,
        _updateAccessToken.default
    ], context = {
        emailAddress,
        username,
        password
    };
    (0, _operation.executeOperations)(operations, (completed)=>{
        const { message } = context;
        console.log(message);
    }, context);
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy9hY3Rpb24vY3JlYXRlQWNjb3VudC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IGNyZWF0ZUFjY291bnRPcGVyYXRpb24gZnJvbSBcIi4uL29wZXJhdGlvbi9jcmVhdGVBY2NvdW50XCI7XG5pbXBvcnQgcGFzc3dvcmRQcm9tcHRPcGVyYXRpb24gZnJvbSBcIi4uL29wZXJhdGlvbi9wcm9tcHQvcGFzc3dvcmRcIjtcbmltcG9ydCB1c2VybmFtZVByb21wdE9wZXJhdGlvbiBmcm9tIFwiLi4vb3BlcmF0aW9uL3Byb21wdC91c2VybmFtZVwiO1xuaW1wb3J0IHVwZGF0ZUFjY2Vzc1Rva2VuT3BlcmF0aW9uIGZyb20gXCIuLi9vcGVyYXRpb24vdXBkYXRlQWNjZXNzVG9rZW5cIjtcbmltcG9ydCBlbWFpbEFkZHJlc3NQcm9tcHRPcGVyYXRpb24gZnJvbSBcIi4uL29wZXJhdGlvbi9wcm9tcHQvZW1haWxBZGRyZXNzXCI7XG5cbmltcG9ydCB7IGV4ZWN1dGVPcGVyYXRpb25zIH0gZnJvbSBcIi4uL3V0aWxpdGllcy9vcGVyYXRpb25cIjtcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gY3JlYXRlQWNjb3VudEFjdGlvbihlbWFpbEFkZHJlc3MpIHtcbiAgY29uc3QgdXNlcm5hbWUgPSBudWxsLFxuICAgICAgICBwYXNzd29yZCA9IG51bGwsXG4gICAgICAgIG9wZXJhdGlvbnMgPSBbXG4gICAgICAgICAgZW1haWxBZGRyZXNzUHJvbXB0T3BlcmF0aW9uLFxuICAgICAgICAgIHVzZXJuYW1lUHJvbXB0T3BlcmF0aW9uLFxuICAgICAgICAgIHBhc3N3b3JkUHJvbXB0T3BlcmF0aW9uLFxuICAgICAgICAgIGNyZWF0ZUFjY291bnRPcGVyYXRpb24sXG4gICAgICAgICAgdXBkYXRlQWNjZXNzVG9rZW5PcGVyYXRpb25cbiAgICAgICAgXSxcbiAgICAgICAgY29udGV4dCA9IHtcbiAgICAgICAgICBlbWFpbEFkZHJlc3MsXG4gICAgICAgICAgdXNlcm5hbWUsXG4gICAgICAgICAgcGFzc3dvcmRcbiAgICAgICAgfTtcblxuICBleGVjdXRlT3BlcmF0aW9ucyhvcGVyYXRpb25zLCAoY29tcGxldGVkKSA9PiB7XG4gICAgY29uc3QgeyBtZXNzYWdlIH0gPSBjb250ZXh0O1xuXG4gICAgY29uc29sZS5sb2cobWVzc2FnZSk7XG4gIH0sIGNvbnRleHQpO1xufVxuIl0sIm5hbWVzIjpbImNyZWF0ZUFjY291bnRBY3Rpb24iLCJlbWFpbEFkZHJlc3MiLCJ1c2VybmFtZSIsInBhc3N3b3JkIiwib3BlcmF0aW9ucyIsImVtYWlsQWRkcmVzc1Byb21wdE9wZXJhdGlvbiIsInVzZXJuYW1lUHJvbXB0T3BlcmF0aW9uIiwicGFzc3dvcmRQcm9tcHRPcGVyYXRpb24iLCJjcmVhdGVBY2NvdW50T3BlcmF0aW9uIiwidXBkYXRlQWNjZXNzVG9rZW5PcGVyYXRpb24iLCJjb250ZXh0IiwiZXhlY3V0ZU9wZXJhdGlvbnMiLCJjb21wbGV0ZWQiLCJtZXNzYWdlIiwiY29uc29sZSIsImxvZyJdLCJtYXBwaW5ncyI6IkFBQUE7Ozs7K0JBVUE7OztlQUF3QkE7OztzRUFSVztpRUFDQztpRUFDQTswRUFDRztxRUFDQzsyQkFFTjs7Ozs7O0FBRW5CLFNBQVNBLG9CQUFvQkMsWUFBWTtJQUN0RCxNQUFNQyxXQUFXLE1BQ1hDLFdBQVcsTUFDWEMsYUFBYTtRQUNYQyxxQkFBMkI7UUFDM0JDLGlCQUF1QjtRQUN2QkMsaUJBQXVCO1FBQ3ZCQyxzQkFBc0I7UUFDdEJDLDBCQUEwQjtLQUMzQixFQUNEQyxVQUFVO1FBQ1JUO1FBQ0FDO1FBQ0FDO0lBQ0Y7SUFFTlEsSUFBQUEsNEJBQWlCLEVBQUNQLFlBQVksQ0FBQ1E7UUFDN0IsTUFBTSxFQUFFQyxPQUFPLEVBQUUsR0FBR0g7UUFFcEJJLFFBQVFDLEdBQUcsQ0FBQ0Y7SUFDZCxHQUFHSDtBQUNMIn0=