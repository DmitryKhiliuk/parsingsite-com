import React from 'react';
import {EnhancedUploadComponent} from "@/app/upload-service/uploadComponent";

const Page = () => {
    return (
        <div style={{height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
            <EnhancedUploadComponent/>
        </div>
    );
};

export default Page;