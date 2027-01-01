import { LoaderFunctionArgs } from "react-router-dom";
import { Event } from "../types/DB";
import { downloadDocsV2, getLink } from "../utils/firebase/firebase-functions";
import { orgContext } from "../utils/react-router/routerContext";

// , ['dateDone', '>', new Date(1970)], ['dateDone', 'desc']

export default function eventLoader({context}: LoaderFunctionArgs): Promise<Event[] | null> {
        const orgId = context.get(orgContext);
    
    return downloadDocsV2('events', undefined, orgId)
        .then(items => {
            if (!items) {
                return items;
            }
            const modifiedItems = items.map((item) => {
                return getLink(item.imageUrl)
                    .then(imgSrc => Object.assign(item, { imgSrc }))
            });

            return Promise.all(modifiedItems);
        })
    // .then(modifiedItesm)
}