/**
 * Check whether a selector is standard
 *
 * @param {string} selector
 * @returns {boolean}
 */
module.exports = (selector) => {
  // SCSS interpolation (compatible with @necrobox/scss-vars-loader)
  if (/#{(?!\$b).+?}/.test(selector)) {
    return false;
  }

  // SCSS placeholder selectors
  return !selector.startsWith('%');
};
