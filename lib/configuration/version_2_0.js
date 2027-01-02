"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "migrateConfigurationToVersion_2_0", {
    enumerable: true,
    get: function() {
        return migrateConfigurationToVersion_2_0;
    }
});
const _versions = require("../versions");
function migrateConfigurationToVersion_2_0(configuration) {
    const version = _versions.VERSION_2_0;
    Object.assign(configuration, {
        version
    });
    return configuration;
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy9jb25maWd1cmF0aW9uL3ZlcnNpb25fMl8wLmpzIl0sInNvdXJjZXNDb250ZW50IjpbIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBWRVJTSU9OXzJfMCB9IGZyb20gXCIuLi92ZXJzaW9uc1wiO1xuXG5leHBvcnQgZnVuY3Rpb24gbWlncmF0ZUNvbmZpZ3VyYXRpb25Ub1ZlcnNpb25fMl8wKGNvbmZpZ3VyYXRpb24pIHtcbiAgY29uc3QgdmVyc2lvbiA9IFZFUlNJT05fMl8wO1xuXG4gIE9iamVjdC5hc3NpZ24oY29uZmlndXJhdGlvbiwge1xuICAgIHZlcnNpb25cbiAgfSk7XG5cbiAgcmV0dXJuIGNvbmZpZ3VyYXRpb247XG59XG4iXSwibmFtZXMiOlsibWlncmF0ZUNvbmZpZ3VyYXRpb25Ub1ZlcnNpb25fMl8wIiwiY29uZmlndXJhdGlvbiIsInZlcnNpb24iLCJWRVJTSU9OXzJfMCIsIk9iamVjdCIsImFzc2lnbiJdLCJtYXBwaW5ncyI6IkFBQUE7Ozs7K0JBSWdCQTs7O2VBQUFBOzs7MEJBRlk7QUFFckIsU0FBU0Esa0NBQWtDQyxhQUFhO0lBQzdELE1BQU1DLFVBQVVDLHFCQUFXO0lBRTNCQyxPQUFPQyxNQUFNLENBQUNKLGVBQWU7UUFDM0JDO0lBQ0Y7SUFFQSxPQUFPRDtBQUNUIn0=