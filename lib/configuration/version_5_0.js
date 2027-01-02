"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "migrateConfigurationToVersion_5_0", {
    enumerable: true,
    get: function() {
        return migrateConfigurationToVersion_5_0;
    }
});
const _constants = require("../constants");
const _versions = require("../versions");
function migrateConfigurationToVersion_5_0(configuration) {
    const { hostURL } = configuration, version = _versions.VERSION_5_0, host = hostURL, identityToken = null;
    delete configuration[_constants.HOST_URL];
    Object.assign(configuration, {
        version,
        host,
        identityToken
    });
    return configuration;
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy9jb25maWd1cmF0aW9uL3ZlcnNpb25fNV8wLmpzIl0sInNvdXJjZXNDb250ZW50IjpbIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBIT1NUX1VSTCB9IGZyb20gXCIuLi9jb25zdGFudHNcIjtcbmltcG9ydCB7IFZFUlNJT05fNV8wIH0gZnJvbSBcIi4uL3ZlcnNpb25zXCI7XG5cbmV4cG9ydCBmdW5jdGlvbiBtaWdyYXRlQ29uZmlndXJhdGlvblRvVmVyc2lvbl81XzAoY29uZmlndXJhdGlvbikge1xuICBjb25zdCB7IGhvc3RVUkwgfSA9IGNvbmZpZ3VyYXRpb24sXG4gICAgICAgIHZlcnNpb24gPSBWRVJTSU9OXzVfMCxcbiAgICAgICAgaG9zdCA9IGhvc3RVUkwsIC8vL1xuICAgICAgICBpZGVudGl0eVRva2VuID0gbnVsbDtcblxuICBkZWxldGUgY29uZmlndXJhdGlvbltIT1NUX1VSTF07XG5cbiAgT2JqZWN0LmFzc2lnbihjb25maWd1cmF0aW9uLCB7XG4gICAgdmVyc2lvbixcbiAgICBob3N0LFxuICAgIGlkZW50aXR5VG9rZW5cbiAgfSk7XG5cbiAgcmV0dXJuIGNvbmZpZ3VyYXRpb247XG59XG4iXSwibmFtZXMiOlsibWlncmF0ZUNvbmZpZ3VyYXRpb25Ub1ZlcnNpb25fNV8wIiwiY29uZmlndXJhdGlvbiIsImhvc3RVUkwiLCJ2ZXJzaW9uIiwiVkVSU0lPTl81XzAiLCJob3N0IiwiaWRlbnRpdHlUb2tlbiIsIkhPU1RfVVJMIiwiT2JqZWN0IiwiYXNzaWduIl0sIm1hcHBpbmdzIjoiQUFBQTs7OzsrQkFLZ0JBOzs7ZUFBQUE7OzsyQkFIUzswQkFDRztBQUVyQixTQUFTQSxrQ0FBa0NDLGFBQWE7SUFDN0QsTUFBTSxFQUFFQyxPQUFPLEVBQUUsR0FBR0QsZUFDZEUsVUFBVUMscUJBQVcsRUFDckJDLE9BQU9ILFNBQ1BJLGdCQUFnQjtJQUV0QixPQUFPTCxhQUFhLENBQUNNLG1CQUFRLENBQUM7SUFFOUJDLE9BQU9DLE1BQU0sQ0FBQ1IsZUFBZTtRQUMzQkU7UUFDQUU7UUFDQUM7SUFDRjtJQUVBLE9BQU9MO0FBQ1QifQ==