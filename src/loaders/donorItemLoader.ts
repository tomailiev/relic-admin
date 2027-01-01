import { LoaderFunctionArgs } from "react-router-dom";
import { downloadOneDoc } from "../utils/firebase/firebase-functions";
import { orgContext } from "../utils/react-router/routerContext";

export default async function donorItemLoader({ params, context }: LoaderFunctionArgs) {
    const docId = params.donorId
    const orgId = context.get(orgContext);

    if (!docId) {
        return { error: true, severity: 'error', message: 'No ID' };
    }
    return await downloadOneDoc('donors', docId, orgId)
        .then(item => item ? item : null)
        .catch(e => {
            console.log(e);

            return { firstName: 'Error', lastName: e.code, recognitionName: e.message, id: e.code, error: true };
        })
}