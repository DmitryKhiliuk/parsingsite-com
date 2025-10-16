declare module '*.svg' {
    import React from "react";
    const SVG: React.VFC<React.SVGProps<SVGSVGElement>>;
    export default SVG;
}

// Расширение типов NextAuth для добавления дополнительных полей
import { DefaultSession } from 'next-auth';

declare module 'next-auth' {
    interface Session {
        user?: (
            & DefaultSession['user']
            & { id?: string }
        );
        accessToken?: string;
        error?: string;
    }
}

declare module 'next-auth/jwt' {
    interface JWT {
        accessToken?: string;
        refreshToken?: string;
        accessTokenExpires?: number;
        error?: string;
    }
}
