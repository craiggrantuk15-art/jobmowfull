import { supabase } from '../lib/supabase';

export interface PortalData {
    customer: {
        id: string;
        name: string;
        email: string;
        phone: string;
        address: string;
        postcode: string;
    };
    jobs: {
        id: string;
        service_name: string;
        status: string;
        scheduled_date: string;
        completed_date: string;
        price_quote: number;
        frequency: string;
        notes: string;
        payment_status: string;
    }[];
    properties: {
        id: string;
        address: string;
        postcode: string;
        lawn_size: string;
        property_type: string;
        lawn_area: number;
    }[];
}

export const fetchPortalData = async (token: string): Promise<PortalData | null> => {
    try {
        const { data, error } = await supabase.rpc('get_customer_portal_data', {
            p_token: token,
        });

        if (error) {
            console.error('Error fetching portal data:', error);
            return null;
        }

        return data as PortalData;
    } catch (err) {
        console.error('Exception fetching portal data:', err);
        return null;
    }
};
