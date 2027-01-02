"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "migrateConfigurationToVersion_5_1", {
    enumerable: true,
    get: function() {
        return migrateConfigurationToVersion_5_1;
    }
});
const _versions = require("../versions");
const _defaults = require("../defaults");
function migrateConfigurationToVersion_5_1(configuration) {
    const version = _versions.VERSION_5_1, shellCommands = _defaults.DEFAULT_SHELL_COMMANDS;
    Object.assign(configuration, {
        version,
        shellCommands
    });
    return configuration;
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy9jb25maWd1cmF0aW9uL3ZlcnNpb25fNV8xLmpzIl0sInNvdXJjZXNDb250ZW50IjpbIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBWRVJTSU9OXzVfMSB9IGZyb20gXCIuLi92ZXJzaW9uc1wiO1xuaW1wb3J0IHsgREVGQVVMVF9TSEVMTF9DT01NQU5EUyB9IGZyb20gXCIuLi9kZWZhdWx0c1wiO1xuXG5leHBvcnQgZnVuY3Rpb24gbWlncmF0ZUNvbmZpZ3VyYXRpb25Ub1ZlcnNpb25fNV8xKGNvbmZpZ3VyYXRpb24pIHtcbiAgY29uc3QgdmVyc2lvbiA9IFZFUlNJT05fNV8xLFxuICAgICAgICBzaGVsbENvbW1hbmRzID0gREVGQVVMVF9TSEVMTF9DT01NQU5EUztcblxuICBPYmplY3QuYXNzaWduKGNvbmZpZ3VyYXRpb24sIHtcbiAgICB2ZXJzaW9uLFxuICAgIHNoZWxsQ29tbWFuZHNcbiAgfSk7XG5cbiAgcmV0dXJuIGNvbmZpZ3VyYXRpb247XG59XG4iXSwibmFtZXMiOlsibWlncmF0ZUNvbmZpZ3VyYXRpb25Ub1ZlcnNpb25fNV8xIiwiY29uZmlndXJhdGlvbiIsInZlcnNpb24iLCJWRVJTSU9OXzVfMSIsInNoZWxsQ29tbWFuZHMiLCJERUZBVUxUX1NIRUxMX0NPTU1BTkRTIiwiT2JqZWN0IiwiYXNzaWduIl0sIm1hcHBpbmdzIjoiQUFBQTs7OzsrQkFLZ0JBOzs7ZUFBQUE7OzswQkFIWTswQkFDVztBQUVoQyxTQUFTQSxrQ0FBa0NDLGFBQWE7SUFDN0QsTUFBTUMsVUFBVUMscUJBQVcsRUFDckJDLGdCQUFnQkMsZ0NBQXNCO0lBRTVDQyxPQUFPQyxNQUFNLENBQUNOLGVBQWU7UUFDM0JDO1FBQ0FFO0lBQ0Y7SUFFQSxPQUFPSDtBQUNUIn0=