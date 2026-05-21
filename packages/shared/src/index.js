/**
 * Shared utilities và types cho monorepo
 */

function getAppVersion() {
  return '1.0.0';
}

function formatDate(date) {
  return new Date(date).toISOString();
}

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

module.exports = {
  getAppVersion,
  formatDate,
  validateEmail
};
