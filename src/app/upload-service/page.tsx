import React from 'react';
import {EnhancedUploadComponent} from "@/app/upload-service/uploadComponent";
import {Htag} from "@/components/Htag";
import Image from "next/image";
import styles from './upload-service.module.sass';
import {FaqSection} from "@/app/upload-service/_faqSection/faqSection";

const Page = () => {
    return (
        <>

            <div className={styles.container}>
                <div className={styles.uploadBlock}>
                    <div className={styles.tryFree}>
                        Попробуй бесплатно
                    </div>
                    <div className={styles.content}>
                        <div className={styles.title}>
                            <Htag tag={'h3'}>Удалить фон на фото онлайн</Htag>
                        </div>
                        <EnhancedUploadComponent/>
                    </div>
                    <div className={styles.imageContainer}>
                        <Image
                            src={'/no_bg_example_11zon.webp'}
                            fill={true}
                            alt="example"
                            quality={100}
                            className={styles.image}
                        />
                    </div>
                </div>
                <div className={styles.infoBlock}>
                    <FaqSection/>
                </div>
            </div>
        </>
    );
};

export default Page;