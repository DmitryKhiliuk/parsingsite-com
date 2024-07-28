import {redirect} from "next/navigation";
import {PROFILE} from "@/const/routes";

const Private = async () => {
    redirect(PROFILE)
};

export default Private;