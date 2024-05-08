import {Metadata} from "next";
import {permanentRedirect} from "next/navigation";

export const metadata: Metadata = {
    title: "Каталог - Парсинг сайтов",
    description: "Каталог - . Парсинг сайтов .Заказать парсинг сайтов, товаров. Получение и обновление данных в Excel формате.",
};
const Catalog = async () => {

    permanentRedirect(`/catalogSearch/categories/all?per_page=9`)
};

export default Catalog;