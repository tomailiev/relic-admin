import { onAuthStateChanged, User } from "firebase/auth";
import { useEffect, useState } from "react";
import { downloadOneDoc } from "../utils/firebase/firebase-functions";
import { auth } from "../utils/firebase/firebase-init";
import { Organization, UserData } from "../types/DB";
import { setCurrentOrgId } from "../utils/react-router/getOrganizationContext";

export function useCurrentUser() {
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserData | null>(null);
  const [organization, setOrganization] = useState<Organization | null>(null)

  useEffect(() => {
    return onAuthStateChanged(auth, async (user) => {
      setAuthUser(user);

      if (user) {
        const userProfile = await downloadOneDoc("users", user.uid);
        const orgProfile = await downloadOneDoc('organizations', userProfile.orgId);
        setProfile(userProfile || null);
        setOrganization(orgProfile);
        setCurrentOrgId(userProfile.orgId);
      } else {
        setProfile(null);
        setOrganization(null);
        setCurrentOrgId(null);
      }
    });
  }, []);

  return { authUser, setAuthUser, profile, setProfile, organization };
}
