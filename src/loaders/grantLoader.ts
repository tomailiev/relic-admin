import { LoaderFunctionArgs } from "react-router-dom";
import { downloadDocsV2 } from "../utils/firebase/firebase-functions";
import { orgContext } from "../utils/react-router/routerContext";

export default function grantLoader({ context }: LoaderFunctionArgs) {
    const orgId = context.get(orgContext);

    return downloadDocsV2('grants', undefined, orgId)
        .catch(e => {
            return [{ name: 'Error', link: e.code, id: e.code, error: true }];
        })
}