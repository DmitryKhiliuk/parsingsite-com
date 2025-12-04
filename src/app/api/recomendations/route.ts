import {NextRequest, NextResponse} from 'next/server';
import {URL} from "@/const/routes";
import {oauth} from "@/utils/oauth";

async function getProduct(id) {
    const url = `${URL}/graphql`;
    const query = `query ProductsForCategories {
    products(where: {include: [${id}], status: "publish", categoryNotIn: "avtokatalog", orderby: {field: MENU_ORDER, order: ASC}}, first: 4) {
      nodes { name databaseId shortDescription(format: RENDERED) slug menuOrder image { sourceUrl } }
    }
  }`;
    const requestData = {url, method: 'POST'};
    const headers = oauth.toHeader(oauth.authorize(requestData));
    const response = await fetch(url, {
        headers: {Authorization: headers['Authorization'], "Content-Type": "application/json"},
        method: "POST",
        body: JSON.stringify({query})
    });
    const res = await response.json();
    return res.data?.products.nodes || [];
}

export async function POST(req: NextRequest) {
    const {related, unsell} = await req.json();
    const [sameProducts, recProducts] = await Promise.all([getProduct(related), getProduct(unsell)]);
    return NextResponse.json({sameProducts, recProducts});
}