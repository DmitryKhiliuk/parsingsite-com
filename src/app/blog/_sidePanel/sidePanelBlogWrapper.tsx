import React, { Suspense } from 'react';
import { SidePanelBlogClient } from "@/app/blog/_sidePanel/sidePanelBlogClient";
import { Loader } from "@/components/loader/loader";

/**
 * Серверный компонент-обертка для SidePanelBlogClient
 * Используется в серверных layout компонентах для отображения боковой панели блога
 */
export const SidePanelBlogWrapper = () => {
    return (
        <Suspense fallback={
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                padding: '40px 0'
            }}>
                <Loader/>
            </div>
        }>
            <SidePanelBlogClient/>
        </Suspense>
    );
};

