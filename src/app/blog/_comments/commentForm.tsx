'use client'

import React, {useState, useEffect} from 'react'
import styles from './comments.module.sass'
import {postCommentBySlug} from '@/requests/blog/forBlog'

interface CommentFormProps {
    slug: string
}

export const CommentForm = ({slug}: CommentFormProps) => {
    const [authorName, setAuthorName] = useState('')
    const [authorEmail, setAuthorEmail] = useState('')
    const [content, setContent] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [message, setMessage] = useState('')
    const [showToast, setShowToast] = useState(false)

    useEffect(() => {
        if (showToast) {
            const timer = setTimeout(() => {
                setShowToast(false)
            }, 4000)
            return () => clearTimeout(timer)
        }
    }, [showToast])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!authorName.trim() || !authorEmail.trim() || !content.trim()) {
            setMessage('Пожалуйста, заполните все поля')
            return
        }

        setIsSubmitting(true)
        setMessage('')

        try {
            const result = await postCommentBySlug(slug, authorName, authorEmail, content)

            if (result.success) {
                setShowToast(true)
                setAuthorName('')
                setAuthorEmail('')
                setContent('')
            } else {
                setMessage(result.message || 'Ошибка при отправке комментария')
            }
        } catch (error) {
            setMessage('Ошибка при отправке комментария')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <>
            {showToast && (
                <div className={styles.toast}>
                    <div className={styles.toastContent}>
                        <span className={styles.toastIcon}>✓</span>
                        <span>Комментарий отправлен на модерацию</span>
                    </div>
                    <button className={styles.toastClose} onClick={() => setShowToast(false)}>×</button>
                </div>
            )}
            <form className={styles.commentForm} onSubmit={handleSubmit}>
                <h3 className={styles.formTitle}>Оставить комментарий</h3>

                <div className={styles.formRow}>
                    <input
                        type="text"
                        placeholder="Ваше имя"
                        value={authorName}
                        onChange={(e) => setAuthorName(e.target.value)}
                        className={styles.input}
                        disabled={isSubmitting}
                    />
                    <input
                        type="email"
                        placeholder="Ваш email"
                        value={authorEmail}
                        onChange={(e) => setAuthorEmail(e.target.value)}
                        className={styles.input}
                        disabled={isSubmitting}
                    />
                </div>

                <textarea
                    placeholder="Ваш комментарий"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className={styles.textarea}
                    rows={4}
                    disabled={isSubmitting}
                />

                {message && <p className={styles.message}>{message}</p>}

                <button
                    type="submit"
                    className={styles.submitButton}
                    disabled={isSubmitting}
                >
                    {isSubmitting ? 'Отправка...' : 'Отправить комментарий'}
                </button>
            </form>
        </>
    )
}

