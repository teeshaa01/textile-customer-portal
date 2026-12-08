export const REQUEST_TYPES = [
  'Product Inquiry',
  'Sample Request',
  'Order Modification',
  'Quality Issue',
  'General Inquiry',
];

export const REQUEST_STATUSES = [
  'Submitted',
  'Under Review',
  'Approved',
  'Rejected',
  'In Progress',
  'Completed',
];

export const FABRIC_TYPES = [
  'Cotton Greige',
  'Polyester Georgette',
  'Viscose Rayon',
  'Polyester Chiffon',
  'Cotton Poplin',
  'Denim Twill',
  'Silk Blend',
  'Linen Blend',
  'Nylon Net',
  'Custom Specification',
];

export const MEASUREMENT_UNITS = [
  'Meters',
  'Yards',
  'Kilograms',
  'Rolls',
  'Pieces',
];

export const TIMELINE_STEPS = [
  {
    key: 'Submitted',
    label: 'Request Submitted',
    description: 'Customer request logged in the SuratTex manufacturing portal.',
  },
  {
    key: 'Under Review',
    label: 'Under Review',
    description: 'Technical & production planning team is reviewing specifications.',
  },
  {
    key: 'Decision',
    label: 'Approved / Rejected',
    description: 'Feasibility, loom availability, and commercial approval status.',
  },
  {
    key: 'In Progress',
    label: 'In Progress',
    description: 'Weaving, dyeing, or quality resolution actively underway.',
  },
  {
    key: 'Completed',
    label: 'Completed',
    description: 'Request fulfilled and closed with final confirmation.',
  },
];

export const ACCEPTED_FILE_TYPES = '.pdf,.doc,.docx,.png,.jpg,.jpeg,.xlsx,.csv';
export const MAX_FILE_SIZE_MB = 5;
export const MAX_FILES_COUNT = 5;
