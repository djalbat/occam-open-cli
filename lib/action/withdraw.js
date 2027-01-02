"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return withdrawAction;
    }
});
const _withdraw = /*#__PURE__*/ _interop_require_default(require("../operation/withdraw"));
const _getAccessToken = /*#__PURE__*/ _interop_require_default(require("../operation/getAccessToken"));
const _areYouSure = /*#__PURE__*/ _interop_require_default(require("../operation/prompt/areYouSure"));
const _releaseName = /*#__PURE__*/ _interop_require_default(require("../operation/prompt/releaseName"));
const _operation = require("../utilities/operation");
const _messages = require("../messages");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
function withdrawAction(releaseName) {
    const password = null, operations = [
        _getAccessToken.default,
        _releaseName.default,
        _areYouSure.default,
        _withdraw.default
    ], context = {
        password,
        releaseName
    };
    (0, _operation.executeOperations)(operations, (completed)=>{
        const success = completed, message = success ? _messages.SUCCESSFUL_WITHDRAW_MESSAGE : _messages.FAILED_WITHDRAW_MESSAGE;
        console.log(message);
    }, context);
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy9hY3Rpb24vd2l0aGRyYXcuanMiXSwic291cmNlc0NvbnRlbnQiOlsiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB3aXRoZHJhd09wZXJhdGlvbiBmcm9tIFwiLi4vb3BlcmF0aW9uL3dpdGhkcmF3XCI7XG5pbXBvcnQgZ2V0QWNjZXNzVG9rZW5PcGVyYXRpb24gZnJvbSBcIi4uL29wZXJhdGlvbi9nZXRBY2Nlc3NUb2tlblwiO1xuaW1wb3J0IGFyZVlvdVN1cmVQcm9tcHRPcGVyYXRpb24gZnJvbSBcIi4uL29wZXJhdGlvbi9wcm9tcHQvYXJlWW91U3VyZVwiO1xuaW1wb3J0IHJlbGVhc2VOYW1lUHJvbXB0T3BlcmF0aW9uIGZyb20gXCIuLi9vcGVyYXRpb24vcHJvbXB0L3JlbGVhc2VOYW1lXCI7XG5cbmltcG9ydCB7IGV4ZWN1dGVPcGVyYXRpb25zIH0gZnJvbSBcIi4uL3V0aWxpdGllcy9vcGVyYXRpb25cIjtcbmltcG9ydCB7IEZBSUxFRF9XSVRIRFJBV19NRVNTQUdFLCBTVUNDRVNTRlVMX1dJVEhEUkFXX01FU1NBR0UgfSBmcm9tIFwiLi4vbWVzc2FnZXNcIjtcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gd2l0aGRyYXdBY3Rpb24ocmVsZWFzZU5hbWUpIHtcbiAgY29uc3QgcGFzc3dvcmQgPSBudWxsLFxuICAgICAgICBvcGVyYXRpb25zID0gW1xuICAgICAgICAgIGdldEFjY2Vzc1Rva2VuT3BlcmF0aW9uLFxuICAgICAgICAgIHJlbGVhc2VOYW1lUHJvbXB0T3BlcmF0aW9uLFxuICAgICAgICAgIGFyZVlvdVN1cmVQcm9tcHRPcGVyYXRpb24sXG4gICAgICAgICAgd2l0aGRyYXdPcGVyYXRpb25cbiAgICAgICAgXSxcbiAgICAgICAgY29udGV4dCA9IHtcbiAgICAgICAgICBwYXNzd29yZCxcbiAgICAgICAgICByZWxlYXNlTmFtZVxuICAgICAgICB9O1xuXG4gIGV4ZWN1dGVPcGVyYXRpb25zKG9wZXJhdGlvbnMsIChjb21wbGV0ZWQpID0+IHtcbiAgICBjb25zdCBzdWNjZXNzID0gY29tcGxldGVkLCAgLy8vXG4gICAgICAgICAgbWVzc2FnZSA9IHN1Y2Nlc3MgP1xuICAgICAgICAgICAgICAgICAgICAgIFNVQ0NFU1NGVUxfV0lUSERSQVdfTUVTU0FHRSA6XG4gICAgICAgICAgICAgICAgICAgICAgICBGQUlMRURfV0lUSERSQVdfTUVTU0FHRTtcblxuICAgIGNvbnNvbGUubG9nKG1lc3NhZ2UpO1xuICB9LCBjb250ZXh0KTtcbn1cbiJdLCJuYW1lcyI6WyJ3aXRoZHJhd0FjdGlvbiIsInJlbGVhc2VOYW1lIiwicGFzc3dvcmQiLCJvcGVyYXRpb25zIiwiZ2V0QWNjZXNzVG9rZW5PcGVyYXRpb24iLCJyZWxlYXNlTmFtZVByb21wdE9wZXJhdGlvbiIsImFyZVlvdVN1cmVQcm9tcHRPcGVyYXRpb24iLCJ3aXRoZHJhd09wZXJhdGlvbiIsImNvbnRleHQiLCJleGVjdXRlT3BlcmF0aW9ucyIsImNvbXBsZXRlZCIsInN1Y2Nlc3MiLCJtZXNzYWdlIiwiU1VDQ0VTU0ZVTF9XSVRIRFJBV19NRVNTQUdFIiwiRkFJTEVEX1dJVEhEUkFXX01FU1NBR0UiLCJjb25zb2xlIiwibG9nIl0sIm1hcHBpbmdzIjoiQUFBQTs7OzsrQkFVQTs7O2VBQXdCQTs7O2lFQVJNO3VFQUNNO21FQUNFO29FQUNDOzJCQUVMOzBCQUNtQzs7Ozs7O0FBRXRELFNBQVNBLGVBQWVDLFdBQVc7SUFDaEQsTUFBTUMsV0FBVyxNQUNYQyxhQUFhO1FBQ1hDLHVCQUF1QjtRQUN2QkMsb0JBQTBCO1FBQzFCQyxtQkFBeUI7UUFDekJDLGlCQUFpQjtLQUNsQixFQUNEQyxVQUFVO1FBQ1JOO1FBQ0FEO0lBQ0Y7SUFFTlEsSUFBQUEsNEJBQWlCLEVBQUNOLFlBQVksQ0FBQ087UUFDN0IsTUFBTUMsVUFBVUQsV0FDVkUsVUFBVUQsVUFDRUUscUNBQTJCLEdBQ3pCQyxpQ0FBdUI7UUFFM0NDLFFBQVFDLEdBQUcsQ0FBQ0o7SUFDZCxHQUFHSjtBQUNMIn0=