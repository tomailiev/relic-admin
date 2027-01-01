import { LoaderFunctionArgs } from "react-router-dom";
import { downloadDocsV2, downloadOneDoc } from "../utils/firebase/firebase-functions";
import { orgContext } from "../utils/react-router/routerContext";

export default function campaignEditLoader({ params, context }: LoaderFunctionArgs) {
    const docId = params.campaignId;
    const orgId = context.get(orgContext);

    if (!docId) {
        return { error: true, severity: 'error', message: 'No ID' };
    }
    return Promise.all([downloadDocsV2('lists', undefined, orgId), downloadOneDoc('campaigns', docId, orgId)])
        .then(([emailLists, campaign]) => {
            return {
                lists: emailLists?.map(({ id, name }) => ({ value: id, display: name })) || [],
                campaign
            }
            // .map(([key, value]) => `${key} (${value})`)
        });
}