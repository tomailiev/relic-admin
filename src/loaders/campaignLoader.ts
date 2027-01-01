import { LoaderFunctionArgs, redirect } from "react-router-dom";
import { downloadDocsV2 } from "../utils/firebase/firebase-functions";
import { orgContext } from "../utils/react-router/routerContext";

export default function campaignLoader({ request, context }: LoaderFunctionArgs) {
    const orgId = context.get(orgContext);
    const url = new URL(request.url);
    const subject = url.searchParams.get('subject');
    
    if (subject) {
        return downloadDocsV2('campaigns', [{ type: 'condition', value: ['subject', '==', decodeURI(subject)] }, { type: 'limit', value: 1 }], orgId)
            .then(campaigns => {
                return campaigns
                    ? redirect(`/campaigns/${campaigns[0].id}`)
                    : redirect('/campaigns/no-data')
            })
            .catch(e => {
                return [{ name: 'Error', link: e.code, id: e.code, error: true }];
            })

    }

    return downloadDocsV2('campaigns', undefined, orgId)
        .catch(e => {
            console.log(e);
            
            return [{ name: 'Error', link: e.code, id: e.code, error: true }];
        })
}