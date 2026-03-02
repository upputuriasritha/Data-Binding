sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
    "use strict";

    return Controller.extend("ui5.trail.databinding.controller.DataType", {

        onInit: function () {
            

            let oData ={
                employee:{
                    "firstName": "John",
                    "lastName": "Doe",
                    "age": 30,
                    "salary": 50000.50,
                    "DateofBirth": "2003/05/20",
                    "Role": "software"
                }
            };
            var oModel = new JSONModel();
              oModel.setData(oData);
              this.getView().setModel(oModel);
              sap.ui.getCore().getMessageManager().registerObject(this.getView(), true);

        },

             
    });
});
