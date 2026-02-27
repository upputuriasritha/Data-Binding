sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller,JSONModel) => {
    "use strict";

    return Controller.extend("ui5.trail.databinding.controller.Aggregation", {
        onInit() {

                var oModel = new JSONModel();
                oModel.loadData("../model/Aggregation.json");
                this.getView().setModel(oModel);
        }
    });
});