// Marketing tracking and HubSpot form settings for amerischools.org.
//
// IDs from AmeriSchools Marketing ("GA4, Meta, and Hubspot" sheet). Anything left blank is simply
// not loaded (Google Ads has not been provided yet).
//
// These IDs are AmeriSchools-only. Do NOT reuse Capstone Quest Academy's GA4 property,
// Meta Pixel, Ads account or HubSpot portal here: the two brands' tracking stays separate.
// (No cross-domain linking to capstonequestacademy.com is configured, on purpose.)

export type FormKind = 'tour' | 'inquiry';

export const tracking = {
  /** GA4 Measurement ID, e.g. "G-ABC123XYZ". */
  ga4Id: 'G-RB5B8T7QRR',
  /** Meta (Facebook/Instagram) Pixel ID, e.g. "1234567890123456". One pixel for all campuses. */
  metaPixelId: '1621903751888857',
  googleAds: {
    /** Google Ads conversion ID, e.g. "AW-123456789". */
    id: '',
    /** Conversion labels from Google Ads (the part after the slash in "AW-123/AbCdEf"). Blank = not sent. */
    conversions: {
      tour_request: '',
      inquiry_submit: '',
      enroll_click: '',
      phone_click: '',
    },
  },
  hubspot: {
    /** HubSpot portal (Hub) ID. Also loads the HubSpot tracking code on every page. */
    portalId: '22105458',
    /** Data region from the HubSpot embed code ("na1", "na2", "eu1"). */
    region: 'na2',
    forms: {
      /** "AmeriSchools – Tour Request" form. */
      tour: 'ffbf2c9e-1570-494d-8536-c6d74a566ce0',
      /** "AmeriSchools – Inquiry" form. */
      inquiry: '5b20c772-9e7d-4454-bf03-180590e638ad',
    },
    /**
     * Internal name of the HubSpot field that holds the campus (a dropdown or hidden field).
     * On campus pages it is pre-filled so leads arrive tagged with the right campus; on general
     * pages families pick from the dropdown. Choosing a campus makes HubSpot show that campus's
     * own grade field (dependent fields): grade__tucson (K–8), grade__yuma_north (K–5),
     * grade__yuma_middle (6–8).
     */
    campusField: 'campus',
    /** Internal value of the HubSpot dropdown option for each campus slug (not the display label). */
    campusValues: {
      tucson: 'Tucson',
      'yuma-north': 'North',
      'yuma-middle': 'Middle',
    } as Record<string, string>,
  },
};

/** Events the site sends (GA4 event name → what triggers it). Shared with the testing report. */
export const trackedEvents = {
  tour_request: 'Tour request form submitted (HubSpot)',
  inquiry_submit: 'Inquiry / student interest form submitted (HubSpot)',
  enroll_click: 'Click on an Apply / Enroll link or the registration packet',
  phone_click: 'Click on any phone number (tel: link)',
  tour_cta_click: 'Click on a "Request a tour" button (before the form)',
} as const;
