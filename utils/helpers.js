function getPriceRange(price, increment = 100000) {
  const lowRange = Math.floor(price / increment) * increment;
  const highRange = lowRange + increment;

  return { lowRange, highRange };
}

module.exports = { getPriceRange };
