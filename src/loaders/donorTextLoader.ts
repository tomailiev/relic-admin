import { LoaderFunctionArgs } from "react-router-dom";
import { downloadOneDoc } from "../utils/firebase/firebase-functions";
import { orgContext } from "../utils/react-router/routerContext";

export default function donorTextLoader({ params, context }: LoaderFunctionArgs) {
    const orgId = context.get(orgContext);

    return downloadOneDoc('textContent', 'secureTexts', orgId)
        .then(({ donorEmailHtmlContent, donorEmailSubject, Artemis, Dionysus, Hermes, Apollo }) => {
            return {
                content: { generic: donorEmailHtmlContent, Dionysus, Artemis, Hermes, Apollo },
                subject: donorEmailSubject,
            };
        });
}