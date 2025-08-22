"use strict";

var express = require('express');

var router = express.Router();

var ctrlMain = require('../controllers/main');

router.get('/', ctrlMain.dashboard);
router.get('/campaign', ctrlMain.campaign);
router.get('/analytics', ctrlMain.analytics);
router.get('/settings', ctrlMain.settings);
module.exports = router;