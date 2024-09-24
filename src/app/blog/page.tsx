import {permanentRedirect} from "next/navigation";
import type {Metadata} from "next";
import {WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";

async function getDataPage() {

    const url = `${WP}/blog`

    const requestData = {
        url,
        method: 'GET',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {
        cache: 'no-cache',
        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/x-www-form-urlencoded"

        },
        method: "GET"
    })

    return response.json()
}
export async function generateMetadata(): Promise<Metadata> {
    const dataPage = await getDataPage();
    console.log('dataPage', dataPage)
    const seo = dataPage[0].acf.seo;
    return {
        title: seo.title,
        description: seo.description,
        keywords: seo.keywords,
    };
}

const Blog = async () => {

    permanentRedirect(`/blog/categories/all?per_page=9`)
};

export default Blog;

