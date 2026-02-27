sap.ui.define([], function () {
   "use strict" ;
    return {
       salutation: function(sGender){
         return sGender === "female" ? "Mrs" : "Mr" ;

        },
        calculation: function(seatMax,seatBooked){
            return (seatMax - seatBooked) + " seats available ";
        }
    }
})