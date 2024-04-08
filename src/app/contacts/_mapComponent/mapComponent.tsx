'use client'
import React from 'react';
import styles from './mapComponent.module.sass'
import {YMaps, Map, Placemark} from '@pbe/react-yandex-maps';

const defaultState = {
    center: [55.692475, 37.551726],
    zoom: 15,
};

export const MapComponent = () => {
    return (
        <div>
            <YMaps>
                <Map defaultState={defaultState}  className={styles.map}>
                    <Placemark geometry={[55.692475, 37.551726]} options={{iconLayout: 'default#image', iconImageHref: '/icons/map-marker.svg', iconImageSize: [72,72]}}/>
                </Map>
            </YMaps>
        </div>
    );
};

