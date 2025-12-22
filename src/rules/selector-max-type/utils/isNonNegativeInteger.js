/**
 * @param {unknown} value
 */
module.exports = (value) => Number.isInteger(value) && typeof value === 'number' && value >= 0;
