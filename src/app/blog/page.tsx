import React from 'react';
import styles from './blog.module.sass'
import {WP} from "@/const/routes";
import {permanentRedirect} from "next/navigation";


const Blog = async () => {

    permanentRedirect(`/blog/categories/all?per_page=9`)
};

export default Blog;

