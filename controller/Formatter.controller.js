sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
    "use strict";

    return Controller.extend("ui5.trail.databinding.controller.Formatter", {

        onInit: function() {
                var oModel=new JSONModel();//creating model instance
                oModel.loadData("../model/Formatter.json");//setting data to the model
                //set the model to the view
                this.getView().setModel(oModel);//default model
              
        },
            carrName(sCarrId){

                switch(sCarrId){
                    case "AA": 
                        return "American Airlines";
                    case "Az":
                        return "Alitalia";
                    case "JL":
                        return "Japan Airlines";
                    default :
                        return  sCarrId ;
            }

        }

             
    });
});
