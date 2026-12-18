import { Router } from 'express'
import {
  getPanelSummary,
  getPanelHeatmap,
  getPanelRegion,
  getPanelUnclassified,
  getPanelUpdates,
  getPanelDemographics,
  getPanelViewership,
  getPanelPayments,
  updatePanelPayment,
  getPaymentHhids,
  getIncentivePayments,
  upsertIncentivePayment,
  getQuestionnaireHhids,
  getQuestionnaireByHhid,
  getQuestionnaireKeyMap,
  upsertQuestionnaire,
  getAllQuestionnaires,
} from './panel.controller'

const router = Router()

// All panel routes are read-only and protected by the authenticate middleware in index.ts
router.get('/summary', getPanelSummary)
router.get('/heatmap', getPanelHeatmap)
router.get('/region/:regionCode', getPanelRegion)
router.get('/unclassified', getPanelUnclassified)
router.get('/updates', getPanelUpdates)
router.get('/demographics', getPanelDemographics)
router.get('/viewership', getPanelViewership)
router.get('/payments', getPanelPayments)
router.get('/payments/hhids', getPaymentHhids)
router.patch('/payments/:id', updatePanelPayment)
router.get('/incentives', getIncentivePayments)
router.post('/incentives', upsertIncentivePayment)
router.get('/questionnaire/hhids', getQuestionnaireHhids)
router.get('/questionnaire/keymap', getQuestionnaireKeyMap)
router.get('/questionnaire/all', getAllQuestionnaires)
router.get('/questionnaire/:hhid', getQuestionnaireByHhid)
router.post('/questionnaire', upsertQuestionnaire)

export default router

