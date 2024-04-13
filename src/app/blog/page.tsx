import React from 'react';
import styles from './test.module.sass'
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
    console.log(posts)

    return (
        <div>

            {posts.map((post, index) => {
                return <div key={post.id}>{post.title.rendered}</div>
            })}
        </div>
    );
};

export default Blog;

