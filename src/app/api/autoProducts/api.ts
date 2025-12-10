import {oauth} from "@/utils/oauth";
import {URL} from "@/const/routes";

export type SecondProduct = {
    name: string;
    databaseId: number;
    shortDescription: string;
    slug: string;
    menuOrder: number;
    image?: {
        sourceUrl: string;
    } | null;
};

type ProductsForCategoriesResponse = {
    data: {
        products: {
            nodes: {
                name: string;
                databaseId: number;
                shortDescription: string;
                slug: string;
                menuOrder: number;
                image: {
                    sourceUrl: string;
                } | null;
            }[];
        };
    };
};

export async function fetchSecondProducts(slug: string): Promise<SecondProduct[]> {
    const url = `${URL}/graphql`;

    const query = `query ProductsForCategories {
      products(
        where: {status: "publish", orderby: {field: MENU_ORDER, order: ASC}, category: "${slug}"}
        first: 999
      ) {
        nodes {
          name
          databaseId
          shortDescription(format: RENDERED)
          slug
          menuOrder
          image {
            sourceUrl
          }
        }
      }
    }`;

    const requestData = {
        url,
        method: "POST",
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {
        headers: {
            Authorization: headers["Authorization"],
            "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({query}),
        cache: "no-store",
    });

    if (!response.ok) {
        throw new Error(`Failed to load products: ${response.status}`);
    }

    const json: ProductsForCategoriesResponse = await response.json();

    return json.data.products.nodes.map((p) => ({
        name: p.name,
        databaseId: p.databaseId,
        shortDescription: p.shortDescription,
        slug: p.slug,
        menuOrder: p.menuOrder,
        image: p.image,
    }));
}
