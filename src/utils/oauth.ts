import OAuth from "oauth-1.0a";
import crypto from "crypto";

export const oauth = new OAuth({
    consumer: {
        key: 'ck_397004106485b1e81059413bed6669b35875a33b',
        secret: 'cs_c5639157991325929b543875e1f7b65a1cfe1c34',
    },
    signature_method: 'HMAC-SHA1',
    hash_function(base_string, key) {
        return crypto
            .createHmac('sha1', key)
            .update(base_string)
            .digest('base64');
    },
});

