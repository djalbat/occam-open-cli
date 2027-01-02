"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return publishAction;
    }
});
const _publish = /*#__PURE__*/ _interop_require_default(require("../operation/publish"));
const _loadProject = /*#__PURE__*/ _interop_require_default(require("../operation/loadProject"));
const _releaseToJSON = /*#__PURE__*/ _interop_require_default(require("../operation/releaseToJSON"));
const _getAccessToken = /*#__PURE__*/ _interop_require_default(require("../operation/getAccessToken"));
const _releaseName = /*#__PURE__*/ _interop_require_default(require("../operation/prompt/releaseName"));
const _executeShallCommands = /*#__PURE__*/ _interop_require_default(require("../operation/executeShallCommands"));
const _updateMetaJSONFileVersion = /*#__PURE__*/ _interop_require_default(require("../operation/updateMetaJSONFileVersion"));
const _constants = require("../constants");
const _operation = require("../utilities/operation");
const _messages = require("../messages");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
function publishAction(releaseName, tail, follow, dryRun, logLevel) {
    const operations = [
        _getAccessToken.default,
        _releaseName.default,
        _loadProject.default,
        _releaseToJSON.default,
        _publish.default,
        _updateMetaJSONFileVersion.default,
        _executeShallCommands.default
    ], success = false, context = {
        tail,
        follow,
        dryRun,
        success,
        logLevel,
        releaseName
    };
    (0, _operation.executeOperations)(operations, (completed)=>{
        const { success, version = null, messages = [] } = context, messagesLength = messages.length;
        if (messagesLength > 0) {
            const message = _constants.DOUBLE_DASH; ///
            messages.push(message);
        }
        if (version !== null) {
            const message = `Version ${version}.`;
            messages.push(message);
        }
        if (success) {
            if (!dryRun) {
                const message = _messages.SUCCESSFUL_PUBLISH_MESSAGE;
                messages.push(message);
            }
        } else {
            const message = _messages.FAILED_PUBLISH_MESSAGE;
            messages.push(message);
        }
        messages.forEach((message)=>{
            console.log(message);
        });
    }, context);
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy9hY3Rpb24vcHVibGlzaC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHB1Ymxpc2hPcGVyYXRpb24gZnJvbSBcIi4uL29wZXJhdGlvbi9wdWJsaXNoXCI7XG5pbXBvcnQgbG9hZFByb2plY3RPcGVyYXRpb24gZnJvbSBcIi4uL29wZXJhdGlvbi9sb2FkUHJvamVjdFwiO1xuaW1wb3J0IHJlbGVhc2VUb0pTT05PcGVyYXRpb24gZnJvbSBcIi4uL29wZXJhdGlvbi9yZWxlYXNlVG9KU09OXCI7XG5pbXBvcnQgZ2V0QWNjZXNzVG9rZW5PcGVyYXRpb24gZnJvbSBcIi4uL29wZXJhdGlvbi9nZXRBY2Nlc3NUb2tlblwiO1xuaW1wb3J0IHJlbGVhc2VOYW1lUHJvbXB0T3BlcmF0aW9uIGZyb20gXCIuLi9vcGVyYXRpb24vcHJvbXB0L3JlbGVhc2VOYW1lXCI7XG5pbXBvcnQgZXhlY3V0ZVNoZWxsQ29tbWFuZHNPcGVyYXRpb24gZnJvbSBcIi4uL29wZXJhdGlvbi9leGVjdXRlU2hhbGxDb21tYW5kc1wiO1xuaW1wb3J0IHVwZGF0ZU1ldGFKU09ORmlsZVZlcnNpb25PcGVyYXRpb24gZnJvbSBcIi4uL29wZXJhdGlvbi91cGRhdGVNZXRhSlNPTkZpbGVWZXJzaW9uXCI7XG5cbmltcG9ydCB7IERPVUJMRV9EQVNIIH0gZnJvbSBcIi4uL2NvbnN0YW50c1wiO1xuaW1wb3J0IHsgZXhlY3V0ZU9wZXJhdGlvbnMgfSBmcm9tIFwiLi4vdXRpbGl0aWVzL29wZXJhdGlvblwiO1xuaW1wb3J0IHsgRkFJTEVEX1BVQkxJU0hfTUVTU0FHRSwgU1VDQ0VTU0ZVTF9QVUJMSVNIX01FU1NBR0UgfSBmcm9tIFwiLi4vbWVzc2FnZXNcIjtcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gcHVibGlzaEFjdGlvbihyZWxlYXNlTmFtZSwgdGFpbCwgZm9sbG93LCBkcnlSdW4sIGxvZ0xldmVsKSB7XG4gIGNvbnN0IG9wZXJhdGlvbnMgPSBbXG4gICAgICAgICAgZ2V0QWNjZXNzVG9rZW5PcGVyYXRpb24sXG4gICAgICAgICAgcmVsZWFzZU5hbWVQcm9tcHRPcGVyYXRpb24sXG4gICAgICAgICAgbG9hZFByb2plY3RPcGVyYXRpb24sXG4gICAgICAgICAgcmVsZWFzZVRvSlNPTk9wZXJhdGlvbixcbiAgICAgICAgICBwdWJsaXNoT3BlcmF0aW9uLFxuICAgICAgICAgIHVwZGF0ZU1ldGFKU09ORmlsZVZlcnNpb25PcGVyYXRpb24sXG4gICAgICAgICAgZXhlY3V0ZVNoZWxsQ29tbWFuZHNPcGVyYXRpb25cbiAgICAgICAgXSxcbiAgICAgICAgc3VjY2VzcyA9IGZhbHNlLFxuICAgICAgICBjb250ZXh0ID0ge1xuICAgICAgICAgIHRhaWwsXG4gICAgICAgICAgZm9sbG93LFxuICAgICAgICAgIGRyeVJ1bixcbiAgICAgICAgICBzdWNjZXNzLFxuICAgICAgICAgIGxvZ0xldmVsLFxuICAgICAgICAgIHJlbGVhc2VOYW1lXG4gICAgICAgIH07XG5cbiAgZXhlY3V0ZU9wZXJhdGlvbnMob3BlcmF0aW9ucywgKGNvbXBsZXRlZCkgPT4ge1xuICAgIGNvbnN0IHsgc3VjY2VzcywgdmVyc2lvbiA9IG51bGwsIG1lc3NhZ2VzID0gW10gfSA9IGNvbnRleHQsXG4gICAgICAgICAgbWVzc2FnZXNMZW5ndGggPSBtZXNzYWdlcy5sZW5ndGg7XG5cbiAgICBpZiAobWVzc2FnZXNMZW5ndGggPiAwKSB7XG4gICAgICBjb25zdCBtZXNzYWdlID0gRE9VQkxFX0RBU0g7ICAvLy9cblxuICAgICAgbWVzc2FnZXMucHVzaChtZXNzYWdlKTtcbiAgICB9XG5cbiAgICBpZiAodmVyc2lvbiAhPT0gbnVsbCkge1xuICAgICAgY29uc3QgbWVzc2FnZSA9IGBWZXJzaW9uICR7dmVyc2lvbn0uYDtcblxuICAgICAgbWVzc2FnZXMucHVzaChtZXNzYWdlKTtcbiAgICB9XG5cbiAgICBpZiAoc3VjY2Vzcykge1xuICAgICAgaWYgKCFkcnlSdW4pIHtcbiAgICAgICAgY29uc3QgbWVzc2FnZSA9IFNVQ0NFU1NGVUxfUFVCTElTSF9NRVNTQUdFO1xuXG4gICAgICAgIG1lc3NhZ2VzLnB1c2gobWVzc2FnZSk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IG1lc3NhZ2UgPSBGQUlMRURfUFVCTElTSF9NRVNTQUdFO1xuXG4gICAgICBtZXNzYWdlcy5wdXNoKG1lc3NhZ2UpO1xuICAgIH1cblxuICAgIG1lc3NhZ2VzLmZvckVhY2goKG1lc3NhZ2UpID0+IHtcbiAgICAgIGNvbnNvbGUubG9nKG1lc3NhZ2UpO1xuICAgIH0pO1xuICB9LCBjb250ZXh0KTtcbn1cbiJdLCJuYW1lcyI6WyJwdWJsaXNoQWN0aW9uIiwicmVsZWFzZU5hbWUiLCJ0YWlsIiwiZm9sbG93IiwiZHJ5UnVuIiwibG9nTGV2ZWwiLCJvcGVyYXRpb25zIiwiZ2V0QWNjZXNzVG9rZW5PcGVyYXRpb24iLCJyZWxlYXNlTmFtZVByb21wdE9wZXJhdGlvbiIsImxvYWRQcm9qZWN0T3BlcmF0aW9uIiwicmVsZWFzZVRvSlNPTk9wZXJhdGlvbiIsInB1Ymxpc2hPcGVyYXRpb24iLCJ1cGRhdGVNZXRhSlNPTkZpbGVWZXJzaW9uT3BlcmF0aW9uIiwiZXhlY3V0ZVNoZWxsQ29tbWFuZHNPcGVyYXRpb24iLCJzdWNjZXNzIiwiY29udGV4dCIsImV4ZWN1dGVPcGVyYXRpb25zIiwiY29tcGxldGVkIiwidmVyc2lvbiIsIm1lc3NhZ2VzIiwibWVzc2FnZXNMZW5ndGgiLCJsZW5ndGgiLCJtZXNzYWdlIiwiRE9VQkxFX0RBU0giLCJwdXNoIiwiU1VDQ0VTU0ZVTF9QVUJMSVNIX01FU1NBR0UiLCJGQUlMRURfUFVCTElTSF9NRVNTQUdFIiwiZm9yRWFjaCIsImNvbnNvbGUiLCJsb2ciXSwibWFwcGluZ3MiOiJBQUFBOzs7OytCQWNBOzs7ZUFBd0JBOzs7Z0VBWks7b0VBQ0k7c0VBQ0U7dUVBQ0M7b0VBQ0c7NkVBQ0c7a0ZBQ0s7MkJBRW5COzJCQUNNOzBCQUNpQzs7Ozs7O0FBRXBELFNBQVNBLGNBQWNDLFdBQVcsRUFBRUMsSUFBSSxFQUFFQyxNQUFNLEVBQUVDLE1BQU0sRUFBRUMsUUFBUTtJQUMvRSxNQUFNQyxhQUFhO1FBQ1hDLHVCQUF1QjtRQUN2QkMsb0JBQTBCO1FBQzFCQyxvQkFBb0I7UUFDcEJDLHNCQUFzQjtRQUN0QkMsZ0JBQWdCO1FBQ2hCQyxrQ0FBa0M7UUFDbENDLDZCQUE2QjtLQUM5QixFQUNEQyxVQUFVLE9BQ1ZDLFVBQVU7UUFDUmI7UUFDQUM7UUFDQUM7UUFDQVU7UUFDQVQ7UUFDQUo7SUFDRjtJQUVOZSxJQUFBQSw0QkFBaUIsRUFBQ1YsWUFBWSxDQUFDVztRQUM3QixNQUFNLEVBQUVILE9BQU8sRUFBRUksVUFBVSxJQUFJLEVBQUVDLFdBQVcsRUFBRSxFQUFFLEdBQUdKLFNBQzdDSyxpQkFBaUJELFNBQVNFLE1BQU07UUFFdEMsSUFBSUQsaUJBQWlCLEdBQUc7WUFDdEIsTUFBTUUsVUFBVUMsc0JBQVcsRUFBRyxHQUFHO1lBRWpDSixTQUFTSyxJQUFJLENBQUNGO1FBQ2hCO1FBRUEsSUFBSUosWUFBWSxNQUFNO1lBQ3BCLE1BQU1JLFVBQVUsQ0FBQyxRQUFRLEVBQUVKLFFBQVEsQ0FBQyxDQUFDO1lBRXJDQyxTQUFTSyxJQUFJLENBQUNGO1FBQ2hCO1FBRUEsSUFBSVIsU0FBUztZQUNYLElBQUksQ0FBQ1YsUUFBUTtnQkFDWCxNQUFNa0IsVUFBVUcsb0NBQTBCO2dCQUUxQ04sU0FBU0ssSUFBSSxDQUFDRjtZQUNoQjtRQUNGLE9BQU87WUFDTCxNQUFNQSxVQUFVSSxnQ0FBc0I7WUFFdENQLFNBQVNLLElBQUksQ0FBQ0Y7UUFDaEI7UUFFQUgsU0FBU1EsT0FBTyxDQUFDLENBQUNMO1lBQ2hCTSxRQUFRQyxHQUFHLENBQUNQO1FBQ2Q7SUFDRixHQUFHUDtBQUNMIn0=