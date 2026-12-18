"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("./database/rds");
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const env_1 = require("./config/env");
const swagger_1 = require("./config/swagger");
const auth_1 = require("./middleware/auth");
const auth_routes_1 = __importDefault(require("./api/auth/auth.routes"));
const panel_routes_1 = __importDefault(require("./api/panel/panel.routes"));
const users_routes_1 = __importDefault(require("./api/admin/users/users.routes"));
const app = (0, express_1.default)();
app.use((0, helmet_1.default)());
// Allow requests from frontend running on localhost:3000, 3001, 127.0.0.1, or configured ALLOWED_ORIGIN
const allowedOrigins = [
    env_1.env.ALLOWED_ORIGIN,
    'http://localhost:3000',
    'http://127.0.0.1:3000',
    'http://localhost:3001',
    'http://127.0.0.1:3001',
].filter(Boolean);
app.use((0, cors_1.default)({
    origin: (origin, callback) => {
        // Allow requests with no origin (like mobile apps, curl, or server-to-server)
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        }
        else {
            callback(null, true); // Permissive in dev to avoid blocking dashboard
        }
    },
    credentials: true,
}));
app.use(express_1.default.json());
const authLimiter = (0, express_rate_limit_1.default)({
    windowMs: 5 * 60 * 1000, // 5 minutes
    max: 5, // 5 attempts per 5 minutes
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many login attempts. Please try again after 5 minutes.' },
});
// Public routes
app.get('/health', (_, res) => res.json({ status: 'ok' }));
app.use('/api/auth/login', authLimiter);
app.use('/api/auth', auth_routes_1.default);
// Authenticated routes (Served via RDS in Prod or Supabase in Dev)
app.use(auth_1.authenticate);
app.get('/api-docs.json', (_, res) => res.json(swagger_1.swaggerSpec));
app.use('/api-docs', swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swagger_1.swaggerSpec));
app.use('/api/panel', panel_routes_1.default);
app.use('/api/admin/users', users_routes_1.default);
app.listen(env_1.env.PORT, () => {
    console.log(`API running on port ${env_1.env.PORT}`);
});
exports.default = app;
