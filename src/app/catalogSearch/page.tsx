import {Metadata} from "next";
import {permanentRedirect} from "next/navigation";

export const metadata:Metadata = {
    title: "parsingsite.ru | Каталог"
}
const Catalog = async () => {

    permanentRedirect(`/catalogSearch/categories/all?per_page=9`)
};

export default Catalog;