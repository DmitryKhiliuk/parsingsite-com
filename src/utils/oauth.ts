import OAuth from "oauth-1.0a";
import crypto from "crypto";

export const oauth = new OAuth({
    consumer: {
        key: 'ck_b7a19828b76e3df4be9e7ab70869ec8069c1ae0c',
        secret: 'cs_541450b9c19d3e3e87eda36c83720ed008d6148e',
    },
    signature_method: 'HMAC-SHA1',
    hash_function(base_string, key) {
        return crypto
            .createHmac('sha1', key)
            .update(base_string)
            .digest('base64');
    },
});

