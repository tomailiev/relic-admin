import { LoaderFunctionArgs } from "react-router-dom";
import { downloadDocsV2 } from "../utils/firebase/firebase-functions";
import { orgContext } from "../utils/react-router/routerContext";

export default function campaignAddLoader({ context }: LoaderFunctionArgs) {
    const orgId = context.get(orgContext);

    return downloadDocsV2('lists', undefined, orgId)
        .then((items) => {
            return items?.map(({ id, name }) => ({ value: id, display: name })) || [];
            // .map(([key, value]) => `${key} (${value})`)
        });
}