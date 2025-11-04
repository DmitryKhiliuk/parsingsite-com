import React, { Suspense } from 'react';
import { SidePanelClient } from "@/components/sidePanel/sidePanelClient";
import { Loader } from "@/components/loader/loader";

/**
 * Серверный компонент-обертка для SidePanelClient
 * Используется в серверных layout компонентах для отображения боковой панели каталога
 */
export const SidePanelWrapper = () => {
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
            <SidePanelClient/>
        </Suspense>
    );
};

