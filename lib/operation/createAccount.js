"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return createAccountOperation;
    }
});
const _post = /*#__PURE__*/ _interop_require_default(require("../post"));
const _uris = require("../uris");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
function createAccountOperation(proceed, abort, context) {
    const { username, password, emailAddress } = context, uri = _uris.CREATE_ACCOUNT_API_URI, json = {
        username,
        password,
        emailAddress
    };
    (0, _post.default)(uri, json, (json)=>{
        const { message = null, accessToken = null } = json;
        Object.assign(context, {
            message,
            accessToken
        });
        proceed();
    });
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy9vcGVyYXRpb24vY3JlYXRlQWNjb3VudC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHBvc3QgZnJvbSBcIi4uL3Bvc3RcIjtcblxuaW1wb3J0IHsgQ1JFQVRFX0FDQ09VTlRfQVBJX1VSSSB9IGZyb20gXCIuLi91cmlzXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIGNyZWF0ZUFjY291bnRPcGVyYXRpb24ocHJvY2VlZCwgYWJvcnQsIGNvbnRleHQpIHtcbiAgY29uc3QgeyB1c2VybmFtZSwgcGFzc3dvcmQsIGVtYWlsQWRkcmVzcyB9ID0gY29udGV4dCxcbiAgICAgICAgdXJpID0gQ1JFQVRFX0FDQ09VTlRfQVBJX1VSSSxcbiAgICAgICAganNvbiA9IHtcbiAgICAgICAgICB1c2VybmFtZSxcbiAgICAgICAgICBwYXNzd29yZCxcbiAgICAgICAgICBlbWFpbEFkZHJlc3NcbiAgICAgICAgfTtcblxuICBwb3N0KHVyaSwganNvbiwgKGpzb24pID0+IHtcbiAgICBjb25zdCB7IG1lc3NhZ2UgPSBudWxsLCBhY2Nlc3NUb2tlbiA9IG51bGwgfSA9IGpzb247XG5cbiAgICBPYmplY3QuYXNzaWduKGNvbnRleHQsIHtcbiAgICAgIG1lc3NhZ2UsXG4gICAgICBhY2Nlc3NUb2tlblxuICAgIH0pO1xuXG4gICAgcHJvY2VlZCgpO1xuICB9KTtcbn1cbiJdLCJuYW1lcyI6WyJjcmVhdGVBY2NvdW50T3BlcmF0aW9uIiwicHJvY2VlZCIsImFib3J0IiwiY29udGV4dCIsInVzZXJuYW1lIiwicGFzc3dvcmQiLCJlbWFpbEFkZHJlc3MiLCJ1cmkiLCJDUkVBVEVfQUNDT1VOVF9BUElfVVJJIiwianNvbiIsInBvc3QiLCJtZXNzYWdlIiwiYWNjZXNzVG9rZW4iLCJPYmplY3QiLCJhc3NpZ24iXSwibWFwcGluZ3MiOiJBQUFBOzs7OytCQU1BOzs7ZUFBd0JBOzs7NkRBSlA7c0JBRXNCOzs7Ozs7QUFFeEIsU0FBU0EsdUJBQXVCQyxPQUFPLEVBQUVDLEtBQUssRUFBRUMsT0FBTztJQUNwRSxNQUFNLEVBQUVDLFFBQVEsRUFBRUMsUUFBUSxFQUFFQyxZQUFZLEVBQUUsR0FBR0gsU0FDdkNJLE1BQU1DLDRCQUFzQixFQUM1QkMsT0FBTztRQUNMTDtRQUNBQztRQUNBQztJQUNGO0lBRU5JLElBQUFBLGFBQUksRUFBQ0gsS0FBS0UsTUFBTSxDQUFDQTtRQUNmLE1BQU0sRUFBRUUsVUFBVSxJQUFJLEVBQUVDLGNBQWMsSUFBSSxFQUFFLEdBQUdIO1FBRS9DSSxPQUFPQyxNQUFNLENBQUNYLFNBQVM7WUFDckJRO1lBQ0FDO1FBQ0Y7UUFFQVg7SUFDRjtBQUNGIn0=