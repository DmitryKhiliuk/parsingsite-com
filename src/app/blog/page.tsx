import React from 'react';
import styles from './blog.module.sass'
import {WP} from "@/const/routes";

const getPosts = async () => {
    const res = await fetch(`${WP}/posts?per_page=100`);
    if (!res.ok) {
        throw new Error('Failed to fetch data')
    }

    return res.json()
}

const Blog = async () => {

    const posts = await getPosts();

    return (
        <div>
        </div>
    );
};

export default Blog;

