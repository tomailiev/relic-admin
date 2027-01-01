import { LoaderFunctionArgs } from "react-router-dom";
import { downloadDocsV2, downloadOneDoc, getLink } from "../utils/firebase/firebase-functions";
import { deschematifyEvent } from "../vars/deschematifyEvent";
import { orgContext } from "../utils/react-router/routerContext";

export default async function eventItemLoader({ params, context }: LoaderFunctionArgs) {
    const orgId = context.get(orgContext);

    const docId = params.eventId
    if (!docId) {
        return { error: true, severity: 'error', message: 'No ID' };
    }
    const doc = await downloadOneDoc('events', docId, orgId);
    if (!doc) return null;
    const musicians = await downloadDocsV2('musicians', undefined, orgId);
    const newMusicians = doc.musicians?.length
        ? doc.musicians
        : null;
    const imgSrc = new File([await getLink(doc.imageUrl)], doc.imageUrl.substring(doc.imageUrl.lastIndexOf('/') + 1));
    const programBook = doc.program && new File([await getLink(doc.program)], doc.program.substring(doc.program.lastIndexOf('/') + 1));
    const eventBanner = doc.bannerHome && new File([await getLink(doc.bannerHome)], doc.bannerHome.substring(doc.bannerHome.lastIndexOf('/') + 1));

    return newMusicians
        ? Object.assign(deschematifyEvent(doc), { imgSrc, programBook, eventBanner, musicians, source: 'musicians', newMusicians })
        : Object.assign(deschematifyEvent(doc), { imgSrc, programBook, eventBanner, musicians, source: 'musicians' })
}