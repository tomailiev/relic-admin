import { LoaderFunctionArgs } from "react-router-dom";
import { downloadOneDoc } from "../utils/firebase/firebase-functions";
import { orgContext } from "../utils/react-router/routerContext";

export default function campaignItemLoader({ params, context }: LoaderFunctionArgs) {
    const orgId = context.get(orgContext);

    const docId = params.campaignId
    if (!docId) {
        return { error: true, severity: 'error', message: 'No ID' };
    }
    return downloadOneDoc('campaigns', docId, orgId)
            .then(item => item ? item : null)
            .catch(console.log);
}