import {permanentRedirect} from "next/navigation";
import type {Metadata} from "next";
import {AI, BLOG, CONTACTS, OLD_URL, WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import {getDataPageForBlogSEO} from "@/requests/blog/forBlog";


export async function generateMetadata(): Promise<Metadata> {
    const dataPage = await getDataPageForBlogSEO();

    const seo = dataPage[0];
    return {
        title: seo.title,
        description: seo.description,
        keywords: seo.keywords,
        alternates: {
            canonical: `${OLD_URL}${BLOG}`,
        },
    };
}

const Blog = async () => {

    permanentRedirect(`/blog/categories/all`)
};

export default Blog;

