"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const panel_controller_1 = require("./panel.controller");
const router = (0, express_1.Router)();
// All panel routes are read-only and protected by the authenticate middleware in index.ts
router.get('/summary', panel_controller_1.getPanelSummary);
router.get('/heatmap', panel_controller_1.getPanelHeatmap);
router.get('/region/:regionCode', panel_controller_1.getPanelRegion);
router.get('/unclassified', panel_controller_1.getPanelUnclassified);
router.get('/updates', panel_controller_1.getPanelUpdates);
router.get('/demographics', panel_controller_1.getPanelDemographics);
router.get('/viewership', panel_controller_1.getPanelViewership);
router.get('/payments', panel_controller_1.getPanelPayments);
router.get('/payments/hhids', panel_controller_1.getPaymentHhids);
router.patch('/payments/:id', panel_controller_1.updatePanelPayment);
router.get('/incentives', panel_controller_1.getIncentivePayments);
router.post('/incentives', panel_controller_1.upsertIncentivePayment);
exports.default = router;
