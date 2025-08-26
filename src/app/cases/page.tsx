import type {Metadata} from "next";
import {permanentRedirect} from "next/navigation";


export const metadata: Metadata = {
  title: "Кейсы",
  description: "Наши успешные кейсы",
};

const Page = async () => {

    permanentRedirect(`/cases/categories/all`)

};

export default Page;