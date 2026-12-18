"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllQuestionnaires = exports.upsertQuestionnaire = exports.getQuestionnaireKeyMap = exports.getQuestionnaireByHhid = exports.getQuestionnaireHhids = exports.upsertIncentivePayment = exports.getIncentivePayments = exports.getPaymentHhids = exports.updatePanelPayment = exports.getPanelPayments = exports.getPanelViewership = exports.getPanelDemographics = exports.getPanelUpdates = exports.getPanelUnclassified = exports.getPanelRegion = exports.getPanelHeatmap = exports.getPanelSummary = void 0;
const panel_repository_1 = require("./panel.repository");
/**
 * GET /api/panel/summary
 * Returns total_target, total_live, total_shortfall, status counts, and breakdowns.
 */
const getPanelSummary = async (req, res) => {
    try {
        const { repo, source } = (0, panel_repository_1.getPanelRepositoryWithSource)(req);
        console.log(`[Panel API] /summary served from: ${source}`);
        res.setHeader('x-data-source', source);
        const data = await repo.getSummary();
        res.json({ ...data, _source: source });
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        res.status(500).json({ error: 'Failed to fetch panel summary', details: message });
    }
};
exports.getPanelSummary = getPanelSummary;
/**
 * GET /api/panel/heatmap
 * Returns flat array of SEC × MOSR cells across all regions with target, live, shortfall.
 */
const getPanelHeatmap = async (req, res) => {
    try {
        const { repo, source } = (0, panel_repository_1.getPanelRepositoryWithSource)(req);
        res.setHeader('x-data-source', source);
        const data = await repo.getHeatmap();
        res.json(data);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        res.status(500).json({ error: 'Failed to fetch panel heatmap', details: message });
    }
};
exports.getPanelHeatmap = getPanelHeatmap;
/**
 * GET /api/panel/region/:regionCode
 * Returns SEC × MOSR breakdown for a single region.
 */
const getPanelRegion = async (req, res) => {
    const rawCode = Array.isArray(req.params.regionCode) ? req.params.regionCode[0] : req.params.regionCode;
    if (!rawCode) {
        res.status(400).json({ error: 'Region code is required' });
        return;
    }
    try {
        const { repo, source } = (0, panel_repository_1.getPanelRepositoryWithSource)(req);
        res.setHeader('x-data-source', source);
        const data = await repo.getRegion(rawCode);
        if (!data) {
            res.status(404).json({ error: `Region ${rawCode} not found` });
            return;
        }
        res.json(data);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        res.status(500).json({ error: 'Failed to fetch region breakdown', details: message });
    }
};
exports.getPanelRegion = getPanelRegion;
/**
 * GET /api/panel/unclassified
 * Returns all live data rows where sec_mapped IS NULL or mos_mapped IS NULL in PRODUCTION.
 */
const getPanelUnclassified = async (req, res) => {
    try {
        const { repo, source } = (0, panel_repository_1.getPanelRepositoryWithSource)(req);
        res.setHeader('x-data-source', source);
        const data = await repo.getUnclassified();
        res.json(data);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        res.status(500).json({ error: 'Failed to fetch unclassified live data', details: message });
    }
};
exports.getPanelUnclassified = getPanelUnclassified;
/**
 * GET /api/panel/updates
 * Returns panel lifecycle updates (e.g. DEINSTALLED), enriched with member counts and details.
 */
const getPanelUpdates = async (req, res) => {
    try {
        const { repo, source } = (0, panel_repository_1.getPanelRepositoryWithSource)(req);
        console.log(`[Panel API] /updates served from: ${source}`);
        res.setHeader('x-data-source', source);
        const data = await repo.getUpdates();
        res.json(data);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        res.status(500).json({ total: 0, rows: [], error: message });
    }
};
exports.getPanelUpdates = getPanelUpdates;
/**
 * GET /api/panel/demographics
 * Returns age and gender breakdown of members in PRODUCTION households.
 */
const getPanelDemographics = async (req, res) => {
    try {
        const { repo, source } = (0, panel_repository_1.getPanelRepositoryWithSource)(req);
        console.log(`[Panel API] /demographics served from: ${source}`);
        res.setHeader('x-data-source', source);
        const data = await repo.getDemographics();
        res.json(data);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        res.status(500).json({ error: 'Failed to fetch panel demographics', details: message });
    }
};
exports.getPanelDemographics = getPanelDemographics;
/**
 * GET /api/panel/viewership
 * Returns image and audio viewership statuses for PRODUCTION households.
 * Query params:
 *   - window: '24h' | '7d' | '30d' | 'all' (default: '24h')
 *   - refresh: 'true' | 'false' (bypass cache)
 */
const getPanelViewership = async (req, res) => {
    try {
        const { repo, source } = (0, panel_repository_1.getPanelRepositoryWithSource)(req);
        const windowParam = typeof req.query.window === 'string' ? req.query.window : '24h';
        const refreshParam = req.query.refresh === 'true';
        console.log(`[Panel API] /viewership served from: ${source} (window=${windowParam}, refresh=${refreshParam})`);
        res.setHeader('x-data-source', source);
        const data = await repo.getViewership(windowParam, refreshParam);
        res.json(data);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        console.error('[Panel API] /viewership error:', message);
        res.status(500).json({ error: 'Failed to fetch panel viewership', details: message });
    }
};
exports.getPanelViewership = getPanelViewership;
/**
 * GET /api/panel/payments
 * Returns all rows from the hh_payment_details view.
 */
const getPanelPayments = async (req, res) => {
    try {
        const { repo, source } = (0, panel_repository_1.getPanelRepositoryWithSource)(req);
        console.log(`[Panel API] /payments served from: ${source}`);
        res.setHeader('x-data-source', source);
        const data = await repo.getPaymentDetails();
        res.json(data);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        res.status(500).json({ error: 'Failed to fetch payment details', details: message });
    }
};
exports.getPanelPayments = getPanelPayments;
/**
 * PATCH /api/panel/payments/:id
 * Updates incentive, one_time_bonus, and quarterly_performance for a household payment row.
 */
const updatePanelPayment = async (req, res) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (!id) {
        res.status(400).json({ error: 'Payment record ID is required' });
        return;
    }
    const parseNumeric = (val) => {
        if (val === null || val === undefined || val === '')
            return null;
        const num = Number(val);
        return Number.isFinite(num) ? num : null;
    };
    const parseText = (val) => {
        if (val === null || val === undefined)
            return null;
        const str = String(val).trim();
        return str === '' ? null : str;
    };
    const name_surname = parseText(req.body?.name_surname);
    const mode_of_payment = parseText(req.body?.mode_of_payment);
    const bank_acc_no = parseText(req.body?.bank_acc_no);
    const passport_number = parseText(req.body?.passport_number);
    const incentive = parseNumeric(req.body?.incentive);
    const one_time_bonus = parseNumeric(req.body?.one_time_bonus);
    const quarterly_performance = parseNumeric(req.body?.quarterly_performance);
    try {
        const { repo, source } = (0, panel_repository_1.getPanelRepositoryWithSource)(req);
        res.setHeader('x-data-source', source);
        await repo.updatePaymentDetails(id, {
            name_surname,
            mode_of_payment,
            bank_acc_no,
            passport_number,
            incentive,
            one_time_bonus,
            quarterly_performance,
        });
        // Echo the saved values back so the frontend can update local display state
        res.json({
            hhid: id,
            name_surname,
            mode_of_payment,
            bank_acc_no,
            passport_number,
            incentive,
            one_time_bonus,
            quarterly_performance,
        });
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        res.status(500).json({ error: 'Failed to update payment details', details: message });
    }
};
exports.updatePanelPayment = updatePanelPayment;
/**
 * GET /api/panel/payments/hhids
 * Returns distinct hhids from hh_payment_info for searchable dropdown.
 */
const getPaymentHhids = async (req, res) => {
    try {
        const { repo, source } = (0, panel_repository_1.getPanelRepositoryWithSource)(req);
        res.setHeader('x-data-source', source);
        const data = await repo.getPaymentHhids();
        res.json(data);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        res.status(500).json({ error: 'Failed to fetch payment HHIDs', details: message });
    }
};
exports.getPaymentHhids = getPaymentHhids;
/**
 * GET /api/panel/incentives?hhid=...&year=...
 * Returns existing hh_incentive_payments rows for a given hhid (and optional year).
 */
const getIncentivePayments = async (req, res) => {
    const hhid = typeof req.query.hhid === 'string' && req.query.hhid.trim() !== ''
        ? req.query.hhid.trim()
        : undefined;
    const yearRaw = typeof req.query.year === 'string' ? Number(req.query.year) : undefined;
    const year = yearRaw !== undefined && Number.isFinite(yearRaw) ? yearRaw : undefined;
    try {
        const { repo, source } = (0, panel_repository_1.getPanelRepositoryWithSource)(req);
        res.setHeader('x-data-source', source);
        const data = await repo.getIncentivePayments(hhid, year);
        res.json(data);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        res.status(500).json({ error: 'Failed to fetch incentive payments', details: message });
    }
};
exports.getIncentivePayments = getIncentivePayments;
/**
 * POST /api/panel/incentives
 * Upserts monthly incentive payment data into hh_incentive_payments.
 */
const upsertIncentivePayment = async (req, res) => {
    const hhid = typeof req.body?.hhid === 'string' ? req.body.hhid.trim() : '';
    const year = Number(req.body?.year);
    const month = typeof req.body?.month === 'string' ? req.body.month.trim().toLowerCase() : '';
    if (!hhid || !Number.isFinite(year) || !month) {
        res.status(400).json({ error: 'hhid, year, and month are required' });
        return;
    }
    const parseNum = (val) => {
        if (val === null || val === undefined || val === '')
            return null;
        const n = Number(val);
        return Number.isFinite(n) ? n : null;
    };
    try {
        const { repo, source } = (0, panel_repository_1.getPanelRepositoryWithSource)(req);
        res.setHeader('x-data-source', source);
        const row = await repo.upsertIncentivePayment({
            hhid,
            year,
            month,
            amount: parseNum(req.body?.amount),
        });
        res.json(row);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        res.status(500).json({ error: 'Failed to save incentive payment', details: message });
    }
};
exports.upsertIncentivePayment = upsertIncentivePayment;
/**
 * GET /api/panel/questionnaire/hhids
 * Returns list of hhids from questionnaire_raw.
 */
const getQuestionnaireHhids = async (req, res) => {
    try {
        const { repo, source } = (0, panel_repository_1.getPanelRepositoryWithSource)(req);
        res.setHeader('x-data-source', source);
        const data = await repo.getQuestionnaireHhids();
        res.json(data);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        res.status(500).json({ error: 'Failed to fetch questionnaire HHIDs', details: message });
    }
};
exports.getQuestionnaireHhids = getQuestionnaireHhids;
/**
 * GET /api/panel/questionnaire/:hhid
 * Returns raw questionnaire row + key_map for a given hhid.
 */
const getQuestionnaireByHhid = async (req, res) => {
    const hhid = Array.isArray(req.params.hhid) ? req.params.hhid[0] : req.params.hhid;
    if (!hhid) {
        res.status(400).json({ error: 'hhid parameter is required' });
        return;
    }
    try {
        const { repo, source } = (0, panel_repository_1.getPanelRepositoryWithSource)(req);
        res.setHeader('x-data-source', source);
        const data = await repo.getQuestionnaireByHhid(hhid);
        res.json(data);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        res.status(500).json({ error: 'Failed to fetch questionnaire data', details: message });
    }
};
exports.getQuestionnaireByHhid = getQuestionnaireByHhid;
/**
 * GET /api/panel/questionnaire/keymap
 * Returns the full questionnaire_key_map for building the form.
 */
const getQuestionnaireKeyMap = async (req, res) => {
    try {
        const { repo, source } = (0, panel_repository_1.getPanelRepositoryWithSource)(req);
        res.setHeader('x-data-source', source);
        const data = await repo.getQuestionnaireKeyMap();
        res.json(data);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        res.status(500).json({ error: 'Failed to fetch questionnaire key map', details: message });
    }
};
exports.getQuestionnaireKeyMap = getQuestionnaireKeyMap;
/**
 * POST /api/panel/questionnaire
 * Upserts a household's questionnaire responses into questionnaire_raw.
 */
const upsertQuestionnaire = async (req, res) => {
    const hhid = typeof req.body?.hhid === 'string' ? req.body.hhid.trim() : '';
    const responses = req.body?.responses;
    if (!hhid || !responses || typeof responses !== 'object') {
        res.status(400).json({ error: 'hhid and responses object are required' });
        return;
    }
    try {
        const { repo, source } = (0, panel_repository_1.getPanelRepositoryWithSource)(req);
        res.setHeader('x-data-source', source);
        const saved = await repo.upsertQuestionnaire(hhid, responses);
        res.json(saved);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        res.status(500).json({ error: 'Failed to save questionnaire', details: message });
    }
};
exports.upsertQuestionnaire = upsertQuestionnaire;
/**
 * GET /api/panel/questionnaire/all
 * Returns all rows from questionnaire_raw.
 */
const getAllQuestionnaires = async (req, res) => {
    try {
        const { repo, source } = (0, panel_repository_1.getPanelRepositoryWithSource)(req);
        res.setHeader('x-data-source', source);
        const data = await repo.getAllQuestionnaires();
        res.json(data);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        res.status(500).json({ error: 'Failed to fetch all questionnaires', details: message });
    }
};
exports.getAllQuestionnaires = getAllQuestionnaires;
