sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
    "use strict";

    return Controller.extend("ui5.trail.databinding.controller.Customdata", {

        onInit: function () {
        var oData = {
        employee: {
            empId: "EMP1001",
            name: "John"
        }
    };
        var oModel = new sap.ui.model.json.JSONModel(oData);
        this.getView().setModel(oModel, "emp");
         sap.ui.getCore().getMessageManager().registerObject(this.getView(), true);
    }
  });
});