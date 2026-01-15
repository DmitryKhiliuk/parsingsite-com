'use client'

import React, {useEffect, useState} from 'react'
import styles from './comments.module.sass'
import dayjs from 'dayjs'
import 'dayjs/locale/ru'
import {getCommentsBySlug} from '@/requests/blog/forBlog'
import {Htag} from '@/components/Htag'
import {CommentForm} from '@/app/blog/_comments/commentForm'

dayjs.locale('ru')

interface CommentType {
    id: number
    date: string
    author_name: string
    content: {
        rendered: string
    }
}

interface CommentsProps {
    slug: string
}

export const Comments = ({slug}: CommentsProps) => {
    const [comments, setComments] = useState<CommentType[]>([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        getCommentsBySlug(slug)
            .then((data) => {
                setComments(Array.isArray(data) ? data : [])
            })
            .catch(() => {
                setComments([])
            })
            .finally(() => {
                setIsLoading(false)
            })
    }, [slug])

    if (isLoading) {
        return (
            <section className={styles.commentsSection}>
                <div style={{textAlign: 'center', padding: '40px', color: '#888'}}>Загрузка комментариев...</div>
            </section>
        )
    }

    return (
        <section className={styles.commentsSection}>
            <Htag tag={'h2'}>Комментарии</Htag>

            {comments.length === 0 ? (
                <p className={styles.noComments}>Добавьте свой комментарий</p>
            ) : (
                <div className={styles.commentsList}>
                    {comments.map((comment) => (
                        <div key={comment.id} className={styles.commentItem}>
                            <div className={styles.commentHeader}>
                                <span className={styles.authorName}>{comment.author_name}</span>
                                <span className={styles.commentDate}>
                                    {dayjs(comment.date).format('DD MMMM YYYY, HH:mm')}
                                </span>
                            </div>
                            <div
                                className={styles.commentContent}
                                dangerouslySetInnerHTML={{__html: comment.content.rendered}}
                            />
                        </div>
                    ))}
                </div>
            )}

            <CommentForm slug={slug} />
        </section>
    )
}

