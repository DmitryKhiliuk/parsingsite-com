import Link from "next/link";
import type { Metadata } from "next";
import styles from "../payment-status.module.sass";
import { addressForMessenger } from "@/data/address";
import { PaymentStatusHomeButton } from "../payment-status-home-button";

export const metadata: Metadata = {
    title: "Ошибка оплаты | parsingsite.ru",
    description: "Уведомление о неуспешной оплате на parsingsite.ru.",
};

const FailPage = () => {
    return (
        <main className={styles.wrapper}>
            <section className={styles.card}>
                <div className={styles.header}>
                    <div
                        className={`${styles.statusIcon} ${styles.fail}`}
                        aria-hidden="true"
                    />
                    <h1 className={styles.title}>Оплата не прошла</h1>
                </div>

                <p className={styles.text}>
                    К сожалению, платеж не был завершен. Попробуйте повторить
                    оплату еще раз. Если ошибка сохраняется, обратитесь в
                    поддержку:{" "}
                    <Link
                        href="mailto:info@parsingsite.ru"
                        className={styles.ctaLink}
                    >
                        info@parsingsite.ru
                    </Link>
                    . Повторите, пожалуйста, оплату.
                </p>

                <div className={styles.cta}>
                    <span>Мы на связи в мессенджерах:</span>
                    <div className={styles.messengers}>
                        {addressForMessenger.map((messenger) => (
                            <Link
                                key={messenger.name}
                                href={messenger.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.messengerLink}
                                style={{
                                    WebkitMaskImage: `url(${messenger.src})`,
                                    maskImage: `url(${messenger.src})`,
                                }}
                            >
                                <span className={styles.srOnly}>
                                    {messenger.name}
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>

                <PaymentStatusHomeButton />
            </section>
        </main>
    );
};

export default FailPage;
