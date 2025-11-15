function omit(obj, omitKey) {
  return Object.keys(obj).reduce((result, key) => {
    if (!omitKey.includes(key)) {
      result[key] = obj[key];
    }
    return result;
  }, {});
}

module.exports = omit;
