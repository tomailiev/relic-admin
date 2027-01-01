import { LoaderFunctionArgs } from "react-router-dom";
import { downloadOneDoc } from "../utils/firebase/firebase-functions";
import deschematifyGrant from "../vars/deschematifyGrant";
import { orgContext } from "../utils/react-router/routerContext";

export default async function grantItemLoader({ params, context }: LoaderFunctionArgs) {
    const docId = params.grantId;
    const orgId = context.get(orgContext);

    if (!docId) {
        return { error: true, severity: 'error', message: 'No ID' };
    }
    return await downloadOneDoc('grants', docId, orgId)
        .then(item => item ? deschematifyGrant(item) : null)
        .catch(console.log);
}