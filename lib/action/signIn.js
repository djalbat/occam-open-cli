"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return signInAction;
    }
});
const _signIn = /*#__PURE__*/ _interop_require_default(require("../operation/signIn"));
const _password = /*#__PURE__*/ _interop_require_default(require("../operation/prompt/password"));
const _updateAccessToken = /*#__PURE__*/ _interop_require_default(require("../operation/updateAccessToken"));
const _emailAddressOrUsername = /*#__PURE__*/ _interop_require_default(require("../operation/prompt/emailAddressOrUsername"));
const _operation = require("../utilities/operation");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
function signInAction(emailAddressOrUsername) {
    const password = null, operations = [
        _emailAddressOrUsername.default,
        _password.default,
        _signIn.default,
        _updateAccessToken.default
    ], context = {
        emailAddressOrUsername,
        password
    };
    (0, _operation.executeOperations)(operations, (completed)=>{
        const { message } = context;
        console.log(message);
    }, context);
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy9hY3Rpb24vc2lnbkluLmpzIl0sInNvdXJjZXNDb250ZW50IjpbIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgc2lnbkluT3BlcmF0aW9uIGZyb20gXCIuLi9vcGVyYXRpb24vc2lnbkluXCI7XG5pbXBvcnQgcGFzc3dvcmRQcm9tcHRPcGVyYXRpb24gZnJvbSBcIi4uL29wZXJhdGlvbi9wcm9tcHQvcGFzc3dvcmRcIjtcbmltcG9ydCB1cGRhdGVBY2Nlc3NUb2tlbk9wZXJhdGlvbiBmcm9tIFwiLi4vb3BlcmF0aW9uL3VwZGF0ZUFjY2Vzc1Rva2VuXCI7XG5pbXBvcnQgZW1haWxBZGRyZXNzT3JVc2VybmFtZVByb21wdE9wZXJhdGlvbiBmcm9tIFwiLi4vb3BlcmF0aW9uL3Byb21wdC9lbWFpbEFkZHJlc3NPclVzZXJuYW1lXCI7XG5cbmltcG9ydCB7IGV4ZWN1dGVPcGVyYXRpb25zIH0gZnJvbSBcIi4uL3V0aWxpdGllcy9vcGVyYXRpb25cIjtcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gc2lnbkluQWN0aW9uKGVtYWlsQWRkcmVzc09yVXNlcm5hbWUpIHtcbiAgY29uc3QgcGFzc3dvcmQgPSBudWxsLFxuICAgICAgICBvcGVyYXRpb25zID0gW1xuICAgICAgICAgIGVtYWlsQWRkcmVzc09yVXNlcm5hbWVQcm9tcHRPcGVyYXRpb24sXG4gICAgICAgICAgcGFzc3dvcmRQcm9tcHRPcGVyYXRpb24sXG4gICAgICAgICAgc2lnbkluT3BlcmF0aW9uLFxuICAgICAgICAgIHVwZGF0ZUFjY2Vzc1Rva2VuT3BlcmF0aW9uXG4gICAgICAgIF0sXG4gICAgICAgIGNvbnRleHQgPSB7XG4gICAgICAgICAgZW1haWxBZGRyZXNzT3JVc2VybmFtZSxcbiAgICAgICAgICBwYXNzd29yZFxuICAgICAgICB9O1xuXG4gIGV4ZWN1dGVPcGVyYXRpb25zKG9wZXJhdGlvbnMsIChjb21wbGV0ZWQpID0+IHtcbiAgICBjb25zdCB7IG1lc3NhZ2UgfSA9IGNvbnRleHQ7XG5cbiAgICBjb25zb2xlLmxvZyhtZXNzYWdlKTtcbiAgfSwgY29udGV4dCk7XG59XG4iXSwibmFtZXMiOlsic2lnbkluQWN0aW9uIiwiZW1haWxBZGRyZXNzT3JVc2VybmFtZSIsInBhc3N3b3JkIiwib3BlcmF0aW9ucyIsImVtYWlsQWRkcmVzc09yVXNlcm5hbWVQcm9tcHRPcGVyYXRpb24iLCJwYXNzd29yZFByb21wdE9wZXJhdGlvbiIsInNpZ25Jbk9wZXJhdGlvbiIsInVwZGF0ZUFjY2Vzc1Rva2VuT3BlcmF0aW9uIiwiY29udGV4dCIsImV4ZWN1dGVPcGVyYXRpb25zIiwiY29tcGxldGVkIiwibWVzc2FnZSIsImNvbnNvbGUiLCJsb2ciXSwibWFwcGluZ3MiOiJBQUFBOzs7OytCQVNBOzs7ZUFBd0JBOzs7K0RBUEk7aUVBQ1E7MEVBQ0c7K0VBQ1c7MkJBRWhCOzs7Ozs7QUFFbkIsU0FBU0EsYUFBYUMsc0JBQXNCO0lBQ3pELE1BQU1DLFdBQVcsTUFDWEMsYUFBYTtRQUNYQywrQkFBcUM7UUFDckNDLGlCQUF1QjtRQUN2QkMsZUFBZTtRQUNmQywwQkFBMEI7S0FDM0IsRUFDREMsVUFBVTtRQUNSUDtRQUNBQztJQUNGO0lBRU5PLElBQUFBLDRCQUFpQixFQUFDTixZQUFZLENBQUNPO1FBQzdCLE1BQU0sRUFBRUMsT0FBTyxFQUFFLEdBQUdIO1FBRXBCSSxRQUFRQyxHQUFHLENBQUNGO0lBQ2QsR0FBR0g7QUFDTCJ9