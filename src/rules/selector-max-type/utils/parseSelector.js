const selectorParser = require('postcss-selector-parser');

/**
 * @param {string} selector
 * @param {import('stylelint').PostcssResult} result
 * @param {import('postcss').Node} node
 * @param {Function} cb
 */
// eslint-disable-next-line consistent-return
module.exports = (selector, result, node, cb) => {
  try {
    return selectorParser(cb).processSync(selector);
  } catch {
    result.warn('Cannot parse selector', { node, stylelintType: 'parseError' });
  }
};
