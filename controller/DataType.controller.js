sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
    "use strict";

    return Controller.extend("ui5.trail.databinding.controller.DataType", {

        onInit: function () {
            var oModel = new JSONModel();
            oModel.loadData("../model/DataType.json");
            this.getView().setModel(oModel);


            this._msgManager = sap.ui.getCore().getMessageManager();
            this.getView().setModel(this._msgManager.getMessageModel(), "message");
            this._msgManager.registerObject(this.getView(), true);
        }
             
    });
});
