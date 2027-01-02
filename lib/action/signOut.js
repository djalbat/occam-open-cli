"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return signOutAction;
    }
});
const _messages = require("../messages");
const _configuration = require("../configuration");
function signOutAction() {
    const message = _messages.SIGN_OUT_MESSAGE;
    (0, _configuration.removeAccessToken)();
    console.log(message);
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy9hY3Rpb24vc2lnbk91dC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgU0lHTl9PVVRfTUVTU0FHRSB9IGZyb20gXCIuLi9tZXNzYWdlc1wiO1xuaW1wb3J0IHsgcmVtb3ZlQWNjZXNzVG9rZW4gfSBmcm9tIFwiLi4vY29uZmlndXJhdGlvblwiO1xuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBzaWduT3V0QWN0aW9uKCkge1xuICBjb25zdCBtZXNzYWdlID0gU0lHTl9PVVRfTUVTU0FHRTtcblxuICByZW1vdmVBY2Nlc3NUb2tlbigpO1xuXG4gIGNvbnNvbGUubG9nKG1lc3NhZ2UpO1xufVxuIl0sIm5hbWVzIjpbInNpZ25PdXRBY3Rpb24iLCJtZXNzYWdlIiwiU0lHTl9PVVRfTUVTU0FHRSIsInJlbW92ZUFjY2Vzc1Rva2VuIiwiY29uc29sZSIsImxvZyJdLCJtYXBwaW5ncyI6IkFBQUE7Ozs7K0JBS0E7OztlQUF3QkE7OzswQkFIUzsrQkFDQztBQUVuQixTQUFTQTtJQUN0QixNQUFNQyxVQUFVQywwQkFBZ0I7SUFFaENDLElBQUFBLGdDQUFpQjtJQUVqQkMsUUFBUUMsR0FBRyxDQUFDSjtBQUNkIn0=