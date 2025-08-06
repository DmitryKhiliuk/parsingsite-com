/*без ограничений на куки*/
'use client'
import React, {useEffect} from 'react';
import Script from "next/script";
import {usePathname, useSearchParams} from "next/navigation";

const Metrika1 = () => {
    const pathName = usePathname();
    const searchParams = useSearchParams();
    useEffect(() => {
        // @ts-ignore
        ym(89691904, "hit", window.location.href);
    }, [pathName, searchParams]);
    return (
        <Script id="yandex-metrika">
            {`
        (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
           m[i].l=1*new Date();
           for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
           k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
           (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
        
           ym(89691904, "init", {
                clickmap:true,
                trackLinks:true,
                accurateTrackBounce:true,
                webvisor:true,
                ecommerce:"dataLayer"
   });
      `}
        </Script>
    );
};

export default Metrika1