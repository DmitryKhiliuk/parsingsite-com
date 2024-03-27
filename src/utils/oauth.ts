import OAuth from "oauth-1.0a";
import crypto from "crypto";

export const oauth = new OAuth({
    consumer: {
        key: 'ck_2b29dc0675bd7e8580f87c975bf0abc7ed2cf94a',
        secret: 'cs_eb98bf78ee9ff45dbcf17b140c98dfac06f3dafc',
    },
    signature_method: 'HMAC-SHA1',
    hash_function(base_string, key) {
        return crypto
            .createHmac('sha1', key)
            .update(base_string)
            .digest('base64');
    },
});

export const url = 'http://parsingsite.ru/wp-json/wc/v3/products';

const requestData = {
    url,
    method: 'GET',
};

export const headers = oauth.toHeader(oauth.authorize(requestData));