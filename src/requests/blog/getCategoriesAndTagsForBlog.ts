import {oauth} from "@/utils/oauth";
import {URL} from "@/const/routes";

export async function getCategoriesForBlog() {
    //const url = `${WP}/categories?hide_empty=true&per_page=100`;
    const url = `${URL}/graphql`;

    const requestData = {
        url,
        method: 'POST',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {

        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/json"

        },
        method: "POST",
        body: JSON.stringify({
            query: `query PostsCategories {
                categories(where: {hideEmpty: true}, first: 100) {
                    nodes {
                        databaseId
                        name
                        count,
                        slug
                    }
                }
            }`
        }),
    })
    const res = await response.json();

    return res.data.categories.nodes;
}

export async function getTagsForBlog() {
    //const url = `${WP}/tags?hide_empty=true&per_page=100`;
    const url = `${URL}/graphql`;

    const requestData = {
        url,
        method: 'POST',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {

        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/json"

        },
        method: "POST",
        body: JSON.stringify({
            query: `query PostsTags {
                  tags(first: 100, where: {hideEmpty: true}) {
                    nodes {
                      name
                      databaseId
                      count,
                      slug
                    }
                  }
                }`
        }),
    })
    const res = await response.json();

    return res.data.tags.nodes;
}