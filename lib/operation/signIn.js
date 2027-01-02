"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return signInOperation;
    }
});
const _post = /*#__PURE__*/ _interop_require_default(require("../post"));
const _uris = require("../uris");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
function signInOperation(proceed, abort, context) {
    const { emailAddressOrUsername, password } = context, uri = _uris.SIGN_IN_API_URI, json = {
        emailAddressOrUsername,
        password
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy9vcGVyYXRpb24vc2lnbkluLmpzIl0sInNvdXJjZXNDb250ZW50IjpbIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgcG9zdCBmcm9tIFwiLi4vcG9zdFwiO1xuXG5pbXBvcnQgeyBTSUdOX0lOX0FQSV9VUkkgfSBmcm9tIFwiLi4vdXJpc1wiO1xuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBzaWduSW5PcGVyYXRpb24ocHJvY2VlZCwgYWJvcnQsIGNvbnRleHQpIHtcbiAgY29uc3QgeyBlbWFpbEFkZHJlc3NPclVzZXJuYW1lLCBwYXNzd29yZCB9ID0gY29udGV4dCxcbiAgICAgICAgdXJpID0gU0lHTl9JTl9BUElfVVJJLFxuICAgICAgICBqc29uID0ge1xuICAgICAgICAgIGVtYWlsQWRkcmVzc09yVXNlcm5hbWUsXG4gICAgICAgICAgcGFzc3dvcmRcbiAgICAgICAgfTtcblxuICBwb3N0KHVyaSwganNvbiwgKGpzb24pID0+IHtcbiAgICBjb25zdCB7IG1lc3NhZ2UgPSBudWxsLCBhY2Nlc3NUb2tlbiA9IG51bGwgfSA9IGpzb247XG5cbiAgICBPYmplY3QuYXNzaWduKGNvbnRleHQsIHtcbiAgICAgIG1lc3NhZ2UsXG4gICAgICBhY2Nlc3NUb2tlblxuICAgIH0pO1xuXG4gICAgcHJvY2VlZCgpO1xuICB9KTtcbn1cbiJdLCJuYW1lcyI6WyJzaWduSW5PcGVyYXRpb24iLCJwcm9jZWVkIiwiYWJvcnQiLCJjb250ZXh0IiwiZW1haWxBZGRyZXNzT3JVc2VybmFtZSIsInBhc3N3b3JkIiwidXJpIiwiU0lHTl9JTl9BUElfVVJJIiwianNvbiIsInBvc3QiLCJtZXNzYWdlIiwiYWNjZXNzVG9rZW4iLCJPYmplY3QiLCJhc3NpZ24iXSwibWFwcGluZ3MiOiJBQUFBOzs7OytCQU1BOzs7ZUFBd0JBOzs7NkRBSlA7c0JBRWU7Ozs7OztBQUVqQixTQUFTQSxnQkFBZ0JDLE9BQU8sRUFBRUMsS0FBSyxFQUFFQyxPQUFPO0lBQzdELE1BQU0sRUFBRUMsc0JBQXNCLEVBQUVDLFFBQVEsRUFBRSxHQUFHRixTQUN2Q0csTUFBTUMscUJBQWUsRUFDckJDLE9BQU87UUFDTEo7UUFDQUM7SUFDRjtJQUVOSSxJQUFBQSxhQUFJLEVBQUNILEtBQUtFLE1BQU0sQ0FBQ0E7UUFDZixNQUFNLEVBQUVFLFVBQVUsSUFBSSxFQUFFQyxjQUFjLElBQUksRUFBRSxHQUFHSDtRQUUvQ0ksT0FBT0MsTUFBTSxDQUFDVixTQUFTO1lBQ3JCTztZQUNBQztRQUNGO1FBRUFWO0lBQ0Y7QUFDRiJ9