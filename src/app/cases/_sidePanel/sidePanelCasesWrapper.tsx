import React, { Suspense } from 'react';
import { SidePanelCasesClient } from "@/app/cases/_sidePanel/sidePanelCasesClient";
import { Loader } from "@/components/loader/loader";

/**
 * Серверный компонент-обертка для SidePanelCasesClient
 * Используется в серверных layout компонентах для отображения боковой панели кейсов
 */
export const SidePanelCasesWrapper = () => {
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
            <SidePanelCasesClient/>
        </Suspense>
    );
};

