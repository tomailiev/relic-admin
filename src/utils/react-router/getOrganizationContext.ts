let currentOrgId: string | null = null;

export function setCurrentOrgId(orgId: string | null) {
    currentOrgId = orgId;
}

export function getCurrentOrgId() {
    // if (!currentOrgId) {
    //     throw new Error("Organization not initialized");
    // }

    return currentOrgId || '';
}