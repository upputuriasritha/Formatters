sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
    "use strict";

    return Controller.extend("ui5.trail.formatters.controller.View1", {

        onInit: function () {

            var oModel = new JSONModel();

            oModel.loadData("../model/order.json");
            this.getView().setModel(oModel);
        },

        formatStatusState: function (sStatus) {
            switch (sStatus) {
                case "In time":
                    return "Success";
                case "Urgent":
                    return "Error";
                case "Pending":
                    return "Warning";
                default:
                    return "None";
            }
        },

       
    });
});
