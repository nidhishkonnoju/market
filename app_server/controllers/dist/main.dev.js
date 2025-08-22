"use strict";

var dashboard = function dashboard(req, res) {
  res.render('dashboard', {
    title: 'Dashboard'
  });
};

var campaign = function campaign(req, res) {
  res.render('campaign', {
    title: 'Campaign'
  });
};

var analytics = function analytics(req, res) {
  res.render('analytics', {
    title: 'Analytics'
  });
};

var settings = function settings(req, res) {
  res.render('settings', {
    title: 'Settings'
  });
};

module.exports = {
  dashboard: dashboard,
  campaign: campaign,
  analytics: analytics,
  settings: settings
};