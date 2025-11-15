function replaceNonUrlWithNull(arr) {
    const isUrl = (str) => {
      // Regular expression to check if a string is a valid URL
      const urlRegex = /^(ftp|http|https):\/\/[^"]+$/;
      return urlRegex.test(str);
    };
  
    const result = arr.map((item) => (isUrl(item?.imageUrl) ? item : null));
    return result;
  }
  module.exports = replaceNonUrlWithNull;