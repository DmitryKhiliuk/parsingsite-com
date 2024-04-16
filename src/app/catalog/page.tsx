import {Metadata} from "next";
import {permanentRedirect} from "next/navigation";

export const metadata:Metadata = {
    title: "parsingsite.ru | Каталог"
}
const Catalog = async () => {

    permanentRedirect(`/catalog/categories/all`)
};

export default Catalog;