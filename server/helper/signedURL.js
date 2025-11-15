const { getSignedUrl } = require("@aws-sdk/cloudfront-signer");


function signedURL(url, params={}) {
  return  getSignedUrl({
        url,
        dateLessThan: new Date(Date.now() + 1000 * 60 * 60 * 24 * 365), // 1 year
        keyPairId: process.env.CLOUD_FRONT_KEY_PAIR_ID,
        privateKey: process.env.CLOUD_FRONT_PRIVATE_KEY,
        ...params,
      })
}

module.exports = signedURL;