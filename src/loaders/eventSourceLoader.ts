import { LoaderFunctionArgs } from "react-router-dom";
import eventProps from "../props/eventProps";
import { downloadDocsV2 } from "../utils/firebase/firebase-functions";
import { orgContext } from "../utils/react-router/routerContext";

export default async function eventSourceLoader({ context }: LoaderFunctionArgs) {
    const orgId = context.get(orgContext);

    const musicians = await downloadDocsV2('musicians', undefined, orgId);
    return { ...eventProps.fields, ...eventProps.filesFields, ...eventProps.filesFields, musicians };
}