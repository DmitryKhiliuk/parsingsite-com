import React from 'react';
import {BubbleMenuWrapper} from "@/app/(services)/_servicesAutoParts/_sectionBubble/bubbleMenuWrapper";

interface SectionBubbleType {
    data: any
}

export const SectionBubble = ({data}: SectionBubbleType) => {
    return <BubbleMenuWrapper data={data}/>
};

