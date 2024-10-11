import {redirect} from "next/navigation";
import {MAINPROF, PROFILE} from "@/const/routes";

const Private = async () => {
    redirect(MAINPROF)
};

export default Private;