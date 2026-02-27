sap.ui.define([
    "sap/ui/model/SimpleType",
    "sap/ui/model/ValidateException"
], function (SimpleType, ValidateException) {
    "use strict";

    return SimpleType.extend("ui5.trail.databinding.types.EMPID", {

        formatValue: function (oValue) {
            return oValue;
        },

        parseValue: function (oValue) {
            return oValue;
        },

        validateValue: function (oValue) 
        {
            if (!/^EMP/.test (oValue)) {
                throw new ValidateException("Employee ID must start with EMP");
            }
        }
    });

});