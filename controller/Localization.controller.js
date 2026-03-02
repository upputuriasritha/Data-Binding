sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/resource/ResourceModel"
], function (Controller, JSONModel, ResourceModel) {
    "use strict";

    return Controller.extend("ui5.trail.databinding.controller.Localization", {

        onInit: function () {

            let oData = {
                employee: {
                    firstName: "John",
                    lastName: "Doe",
                    DOB: "2003/05/20"
                }
            };

            var oModel = new JSONModel();
            oModel.setData(oData);
            this.getView().setModel(oModel);

            const i18nModel = new ResourceModel({
                bundleName: "ui5.trail.databinding.i18n.i18n"
            });

            this.getView().setModel(i18nModel, "i18n");
        },
        onAfterRendering: function(){
            const Oi18nModel = this.getView().getModel("i18n");
            var Odate = new Date();
                var sText = Oi18nModel.getResourceBundle().getText("MainLabelDate" , [Odate , 'ptext']);
                console.log(sText);
        }

    });
});