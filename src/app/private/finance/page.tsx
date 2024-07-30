import React from 'react';
import {Htag} from "@/components/Htag";
import {Pay} from "@/app/private/finance/_pay";

const Finance = () => {


    return (
        <div>
            <Htag tag={'h4'}>Пополнить балланс</Htag>
            <Pay/>
        </div>
    );
};

export default Finance;