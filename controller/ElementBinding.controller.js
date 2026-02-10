sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    
], function(Controller,JSONModel) {
    "use strict";
    return Controller.extend("ui5.trail.databinding.controller.ElementBinding",{
        onInit: function() {
                var oModel=new JSONModel();
                oModel.loadData("../model/ElementBinding.json");
                this.getView().setModel(oModel);
            },
        onSelectionChange:function(oEvent){
            debugger;
            var oSelectedItem=oEvent.getParameter("selectedItem");
           
            if(oSelectedItem){
                 const sPath = oSelectedItem.getBindingContext().getPath();
                this.getView().byId("idEmployeesList").bindElement(sPath);
            }
            else{
                console.log("No item selected");
            }
        }
        
    });
});