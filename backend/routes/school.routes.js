const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/school.controller');
const { requireAuth, requireAdmin, requireOwnSchool } = require('../middleware/auth');

// ── AUTHENTICATED SCHOOL PROFILE ROUTES ──
// Placed before /:id so Express does not match them as an id parameter.
router.get('/profile',   requireAuth, requireAdmin, ctrl.getProfile);
router.put('/profile',   requireAuth, requireAdmin, ctrl.updateProfile);
router.post('/profile/change-password', requireAuth, requireAdmin, ctrl.updateAdminPassword);
router.post('/profile/judge-password',  requireAuth, requireAdmin, ctrl.updateProfileJudgePassword);

// ── CREATE SCHOOL + ADMIN (atomic) — public self-registration ──
router.post('/create', ctrl.create);

// ── LIST: only the caller's own institution (no cross-tenant listing) ──
router.get('/', requireAuth, requireAdmin, ctrl.list);

// ── PER-ID ROUTES: administrator + ownership required (judge tokens are refused) ──
router.get('/:id',                  requireAuth, requireAdmin, requireOwnSchool, ctrl.getById);
router.put('/:id',                  requireAuth, requireAdmin, requireOwnSchool, ctrl.update);
router.patch('/:id/judge-password', requireAuth, requireAdmin, requireOwnSchool, ctrl.updateJudgePassword);
router.delete('/:id',               requireAuth, requireAdmin, requireOwnSchool, ctrl.remove);

module.exports = router;
