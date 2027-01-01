import { Dispatch, SetStateAction } from "react";

export interface CommonDialog {
    open: boolean;
    setOpen: Dispatch<SetStateAction<boolean>>;
};

export interface ActionDialog extends CommonDialog {
    handleSend: () => {}
};

export interface DonationInfo {
    index: number;
    email: string;
    address?: string;
    subject: string;
    content: { [key: string]: string; };
    tier: string;
    recognitionName: string;
    amount: number;
    campaign: string;
    date: string;
    acknowledged?: {
        to: string;
        from: string;
        subject: string;
        content: string;
        sent: string;
    };
}