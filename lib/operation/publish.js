"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return publishOperation;
    }
});
const _occammodel = require("occam-model");
const _post = /*#__PURE__*/ _interop_require_default(require("../post"));
const _uris = require("../uris");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
function publishOperation(proceed, abort, context) {
    const { tail, follow, dryRun, release, logLevel, releaseName, accessToken } = context, uri = `${_uris.PUBLISH_API_URI}/${releaseName}`, json = {
        tail,
        follow,
        dryRun,
        release,
        logLevel,
        accessToken
    };
    (0, _post.default)(uri, json, (json)=>{
        const { success, messages } = json;
        let { version = null } = json;
        if (version !== null) {
            const string = version; ///
            version = _occammodel.Version.fromString(string);
        }
        Object.assign(context, {
            success,
            version,
            messages
        });
        proceed();
    });
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy9vcGVyYXRpb24vcHVibGlzaC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgVmVyc2lvbiB9IGZyb20gXCJvY2NhbS1tb2RlbFwiO1xuXG5pbXBvcnQgcG9zdCBmcm9tIFwiLi4vcG9zdFwiO1xuXG5pbXBvcnQgeyBQVUJMSVNIX0FQSV9VUkkgfSBmcm9tIFwiLi4vdXJpc1wiO1xuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBwdWJsaXNoT3BlcmF0aW9uKHByb2NlZWQsIGFib3J0LCBjb250ZXh0KSB7XG4gIGNvbnN0IHsgdGFpbCwgZm9sbG93LCBkcnlSdW4sIHJlbGVhc2UsIGxvZ0xldmVsLCByZWxlYXNlTmFtZSwgYWNjZXNzVG9rZW4gfSA9IGNvbnRleHQsXG4gICAgICAgIHVyaSA9IGAke1BVQkxJU0hfQVBJX1VSSX0vJHtyZWxlYXNlTmFtZX1gLFxuICAgICAgICBqc29uID0ge1xuICAgICAgICAgIHRhaWwsXG4gICAgICAgICAgZm9sbG93LFxuICAgICAgICAgIGRyeVJ1bixcbiAgICAgICAgICByZWxlYXNlLFxuICAgICAgICAgIGxvZ0xldmVsLFxuICAgICAgICAgIGFjY2Vzc1Rva2VuXG4gICAgICAgIH07XG5cbiAgcG9zdCh1cmksIGpzb24sIChqc29uKSA9PiB7XG4gICAgY29uc3QgeyBzdWNjZXNzLCBtZXNzYWdlcyB9ID0ganNvblxuXG4gICAgbGV0IHsgdmVyc2lvbiA9IG51bGwgfSA9IGpzb247XG5cbiAgICBpZiAodmVyc2lvbiAhPT0gbnVsbCkge1xuICAgICAgY29uc3Qgc3RyaW5nID0gdmVyc2lvbjsgIC8vL1xuXG4gICAgICB2ZXJzaW9uID0gVmVyc2lvbi5mcm9tU3RyaW5nKHN0cmluZyk7XG4gICAgfVxuXG4gICAgT2JqZWN0LmFzc2lnbihjb250ZXh0LCB7XG4gICAgICBzdWNjZXNzLFxuICAgICAgdmVyc2lvbixcbiAgICAgIG1lc3NhZ2VzXG4gICAgfSk7XG5cbiAgICBwcm9jZWVkKCk7XG4gIH0pO1xufVxuIl0sIm5hbWVzIjpbInB1Ymxpc2hPcGVyYXRpb24iLCJwcm9jZWVkIiwiYWJvcnQiLCJjb250ZXh0IiwidGFpbCIsImZvbGxvdyIsImRyeVJ1biIsInJlbGVhc2UiLCJsb2dMZXZlbCIsInJlbGVhc2VOYW1lIiwiYWNjZXNzVG9rZW4iLCJ1cmkiLCJQVUJMSVNIX0FQSV9VUkkiLCJqc29uIiwicG9zdCIsInN1Y2Nlc3MiLCJtZXNzYWdlcyIsInZlcnNpb24iLCJzdHJpbmciLCJWZXJzaW9uIiwiZnJvbVN0cmluZyIsIk9iamVjdCIsImFzc2lnbiJdLCJtYXBwaW5ncyI6IkFBQUE7Ozs7K0JBUUE7OztlQUF3QkE7Ozs0QkFOQTs2REFFUDtzQkFFZTs7Ozs7O0FBRWpCLFNBQVNBLGlCQUFpQkMsT0FBTyxFQUFFQyxLQUFLLEVBQUVDLE9BQU87SUFDOUQsTUFBTSxFQUFFQyxJQUFJLEVBQUVDLE1BQU0sRUFBRUMsTUFBTSxFQUFFQyxPQUFPLEVBQUVDLFFBQVEsRUFBRUMsV0FBVyxFQUFFQyxXQUFXLEVBQUUsR0FBR1AsU0FDeEVRLE1BQU0sR0FBR0MscUJBQWUsQ0FBQyxDQUFDLEVBQUVILGFBQWEsRUFDekNJLE9BQU87UUFDTFQ7UUFDQUM7UUFDQUM7UUFDQUM7UUFDQUM7UUFDQUU7SUFDRjtJQUVOSSxJQUFBQSxhQUFJLEVBQUNILEtBQUtFLE1BQU0sQ0FBQ0E7UUFDZixNQUFNLEVBQUVFLE9BQU8sRUFBRUMsUUFBUSxFQUFFLEdBQUdIO1FBRTlCLElBQUksRUFBRUksVUFBVSxJQUFJLEVBQUUsR0FBR0o7UUFFekIsSUFBSUksWUFBWSxNQUFNO1lBQ3BCLE1BQU1DLFNBQVNELFNBQVUsR0FBRztZQUU1QkEsVUFBVUUsbUJBQU8sQ0FBQ0MsVUFBVSxDQUFDRjtRQUMvQjtRQUVBRyxPQUFPQyxNQUFNLENBQUNuQixTQUFTO1lBQ3JCWTtZQUNBRTtZQUNBRDtRQUNGO1FBRUFmO0lBQ0Y7QUFDRiJ9