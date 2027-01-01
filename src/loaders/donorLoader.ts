import { LoaderFunction } from "react-router-dom";
import { downloadDocsV2 } from "../utils/firebase/firebase-functions";
import { orgContext } from "../utils/react-router/routerContext";

const donorLoader: LoaderFunction = ({ context }) => {
    const orgId = context.get(orgContext);

    return downloadDocsV2('donors', undefined, orgId)
        .catch(e => {
            return [{ firstName: 'Error', lastName: e.code, recognitionName: e.message, id: e.code, error: true }];
        })
};

export default donorLoader;