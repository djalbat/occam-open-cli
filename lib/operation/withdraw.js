"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return withdrawOperation;
    }
});
const _post = /*#__PURE__*/ _interop_require_default(require("../post"));
const _uris = require("../uris");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
function withdrawOperation(proceed, abort, context) {
    const { releaseName, accessToken } = context, uri = `${_uris.WITHDRAW_API_URI}/${releaseName}`, json = {
        accessToken
    };
    (0, _post.default)(uri, json, (json)=>{
        proceed();
    });
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy9vcGVyYXRpb24vd2l0aGRyYXcuanMiXSwic291cmNlc0NvbnRlbnQiOlsiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCBwb3N0IGZyb20gXCIuLi9wb3N0XCI7XG5cbmltcG9ydCB7IFdJVEhEUkFXX0FQSV9VUkkgfSBmcm9tIFwiLi4vdXJpc1wiO1xuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiB3aXRoZHJhd09wZXJhdGlvbihwcm9jZWVkLCBhYm9ydCwgY29udGV4dCkge1xuICBjb25zdCB7IHJlbGVhc2VOYW1lLCBhY2Nlc3NUb2tlbiB9ID0gY29udGV4dCxcbiAgICAgICAgdXJpID0gYCR7V0lUSERSQVdfQVBJX1VSSX0vJHtyZWxlYXNlTmFtZX1gLFxuICAgICAgICBqc29uID0ge1xuICAgICAgICAgIGFjY2Vzc1Rva2VuXG4gICAgICAgIH07XG5cbiAgcG9zdCh1cmksIGpzb24sIChqc29uKSA9PiB7XG4gICAgcHJvY2VlZCgpO1xuICB9KTtcbn1cbiJdLCJuYW1lcyI6WyJ3aXRoZHJhd09wZXJhdGlvbiIsInByb2NlZWQiLCJhYm9ydCIsImNvbnRleHQiLCJyZWxlYXNlTmFtZSIsImFjY2Vzc1Rva2VuIiwidXJpIiwiV0lUSERSQVdfQVBJX1VSSSIsImpzb24iLCJwb3N0Il0sIm1hcHBpbmdzIjoiQUFBQTs7OzsrQkFNQTs7O2VBQXdCQTs7OzZEQUpQO3NCQUVnQjs7Ozs7O0FBRWxCLFNBQVNBLGtCQUFrQkMsT0FBTyxFQUFFQyxLQUFLLEVBQUVDLE9BQU87SUFDL0QsTUFBTSxFQUFFQyxXQUFXLEVBQUVDLFdBQVcsRUFBRSxHQUFHRixTQUMvQkcsTUFBTSxHQUFHQyxzQkFBZ0IsQ0FBQyxDQUFDLEVBQUVILGFBQWEsRUFDMUNJLE9BQU87UUFDTEg7SUFDRjtJQUVOSSxJQUFBQSxhQUFJLEVBQUNILEtBQUtFLE1BQU0sQ0FBQ0E7UUFDZlA7SUFDRjtBQUNGIn0=