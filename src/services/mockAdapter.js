import { AxiosError, AxiosHeaders } from 'axios';

const DB_STORAGE_KEY = 'surattex_mock_db_v2';

export const DEMO_CREDENTIALS = {
  email: 'demo.customer@example.com',
  password: 'DemoPass@123',
};

const SEED_USERS = [
  {
    id: 'cust_1001',
    customerId: 'DEMO-CUST-1001',
    name: 'Aarav Mehta',
    email: 'demo.customer@example.com',
    password: 'DemoPass@123',
    companyName: 'Sample Textile Buyers Pvt. Ltd.',
    phone: '+91 90000 00001',
    gstNumber: '24AAAAA0000A1Z5',
    city: 'Surat, Gujarat',
    address: 'Demo Plot 100, Sample Industrial Estate, Surat - 395001, Gujarat',
    accountStatus: 'Active',
    accountTier: 'Enterprise B2B (Demo)',
    createdAt: '2024-06-15T09:30:00.000Z',
  },
];

const SEED_REQUESTS = [
  {
    id: 'req_01',
    requestId: 'REQ-2026-0041',
    customerId: 'cust_1001',
    requestType: 'Sample Request',
    subject: '60s Combed Cotton Poplin Dye Lot Swatches',
    description:
      'Requesting 5-meter lab-dip sample yardage in Ivory White, Navy Blue, and Olive Green for Autumn/Winter shirting bulk approval.',
    product: {
      productName: '60s Combed Cotton Poplin (58" Width)',
      fabricType: 'Cotton Poplin',
      quantity: 15,
      unit: 'Meters',
      requiredDeliveryDate: '2026-12-18',
    },
    additionalNotes:
      'Please include GSM test report and shrinkage percentage sheet with the courier dispatch.',
    contactInfo: {
      contactName: 'Aarav Mehta',
      contactPhone: '+91 90000 00001',
      contactEmail: 'demo.customer@example.com',
    },
    documents: [
      {
        name: 'pantone-shade-card-aw26.pdf',
        size: 428190,
        type: 'application/pdf',
        uploadedAt: '2026-11-28T10:15:00.000Z',
      },
    ],
    status: 'In Progress',
    statusHistory: [
      {
        status: 'Submitted',
        timestamp: '2026-11-28T10:15:00.000Z',
        note: 'Sample request submitted via Customer Portal.',
      },
      {
        status: 'Under Review',
        timestamp: '2026-11-29T06:40:00.000Z',
        note: 'Assigned to Dye House Lab (Unit II, Pandesara).',
      },
      {
        status: 'Approved',
        timestamp: '2026-11-30T11:20:00.000Z',
        note: 'Lab-dip recipe approved by Master Dyer; weaving scheduled.',
      },
      {
        status: 'In Progress',
        timestamp: '2026-12-03T08:05:00.000Z',
        note: 'Sample dyeing batch #LD-884 currently in finishing line.',
      },
    ],
    createdAt: '2026-11-28T10:15:00.000Z',
    updatedAt: '2026-12-03T08:05:00.000Z',
  },
  {
    id: 'req_02',
    requestId: 'REQ-2026-0039',
    customerId: 'cust_1001',
    requestType: 'Product Inquiry',
    subject: 'Bulk Pricing & Lead Time for 44" Polyester Georgette',
    description:
      'Looking for monthly contract pricing for 25,000 meters/month of 60 GSM dyed Polyester Georgette for domestic ethnic wear line.',
    product: {
      productName: '60 GSM Dyed Polyester Georgette',
      fabricType: 'Polyester Georgette',
      quantity: 25000,
      unit: 'Meters',
      requiredDeliveryDate: '2027-01-10',
    },
    additionalNotes: 'Require confirmation on minimum order quantity per shade.',
    contactInfo: {
      contactName: 'Sample Sourcing Desk',
      contactPhone: '+91 90000 00002',
      contactEmail: 'sourcing@example.com',
    },
    documents: [],
    status: 'Under Review',
    statusHistory: [
      {
        status: 'Submitted',
        timestamp: '2026-12-02T09:10:00.000Z',
        note: 'Inquiry submitted by customer.',
      },
      {
        status: 'Under Review',
        timestamp: '2026-12-02T14:30:00.000Z',
        note: 'Commercial sales desk reviewing loom capacity for Q1 2027.',
      },
    ],
    createdAt: '2026-12-02T09:10:00.000Z',
    updatedAt: '2026-12-02T14:30:00.000Z',
  },
  {
    id: 'req_03',
    requestId: 'REQ-2026-0035',
    customerId: 'cust_1001',
    requestType: 'Order Modification',
    subject: 'Increase Roll Allocation on PO #DEMO-9021 (Cotton Greige)',
    description:
      'Requesting to revise existing greige fabric order from 80 rolls to 110 rolls under the same beam lot if warp stock is available.',
    product: {
      productName: '40s x 40s Cotton Greige Fabric',
      fabricType: 'Cotton Greige',
      quantity: 110,
      unit: 'Rolls',
      requiredDeliveryDate: '2026-12-12',
    },
    additionalNotes: 'Urgent confirmation needed before dispatch gate pass.',
    contactInfo: {
      contactName: 'Aarav Mehta',
      contactPhone: '+91 90000 00001',
      contactEmail: 'demo.customer@example.com',
    },
    documents: [
      {
        name: 'PO-DEMO-9021-amendment.pdf',
        size: 194500,
        type: 'application/pdf',
        uploadedAt: '2026-11-20T07:50:00.000Z',
      },
    ],
    status: 'Completed',
    statusHistory: [
      {
        status: 'Submitted',
        timestamp: '2026-11-20T07:50:00.000Z',
        note: 'Order modification requested.',
      },
      {
        status: 'Under Review',
        timestamp: '2026-11-20T10:00:00.000Z',
        note: 'Weaving floor supervisor checked grey stock availability.',
      },
      {
        status: 'Approved',
        timestamp: '2026-11-20T13:15:00.000Z',
        note: 'Additional 30 rolls allocated from Beam Lot #B-219.',
      },
      {
        status: 'In Progress',
        timestamp: '2026-11-22T06:00:00.000Z',
        note: 'Inspection and folding underway at Sachin Packing Wing.',
      },
      {
        status: 'Completed',
        timestamp: '2026-11-25T16:45:00.000Z',
        note: 'All 110 rolls dispatched via Surat-Mumbai transport.',
      },
    ],
    createdAt: '2026-11-20T07:50:00.000Z',
    updatedAt: '2026-11-25T16:45:00.000Z',
  },
  {
    id: 'req_04',
    requestId: 'REQ-2026-0031',
    customerId: 'cust_1001',
    requestType: 'Quality Issue',
    subject: 'Selvedge Tension Variance on Lot #VR-408',
    description:
      'Observed minor selvedge waviness on 4 rolls out of 40 in Viscose Rayon batch delivered on Nov 10. Requesting QC inspection.',
    product: {
      productName: '120 GSM Viscose Rayon Slub',
      fabricType: 'Viscose Rayon',
      quantity: 4,
      unit: 'Rolls',
      requiredDeliveryDate: '2026-11-28',
    },
    additionalNotes: 'Photos of roll tags and defect markings attached.',
    contactInfo: {
      contactName: 'Sample QA Lead',
      contactPhone: '+91 90000 00003',
      contactEmail: 'qc@example.com',
    },
    documents: [
      {
        name: 'vr408-defect-report.pdf',
        size: 612040,
        type: 'application/pdf',
        uploadedAt: '2026-11-12T11:00:00.000Z',
      },
    ],
    status: 'Completed',
    statusHistory: [
      {
        status: 'Submitted',
        timestamp: '2026-11-12T11:00:00.000Z',
        note: 'Quality issue logged with roll batch reference.',
      },
      {
        status: 'Under Review',
        timestamp: '2026-11-12T15:20:00.000Z',
        note: 'QA Manager assigned field inspection.',
      },
      {
        status: 'Approved',
        timestamp: '2026-11-14T09:45:00.000Z',
        note: 'Claim verified; replacement of 4 rolls approved.',
      },
      {
        status: 'In Progress',
        timestamp: '2026-11-15T08:30:00.000Z',
        note: 'Replacement rolls undergoing 4-point inspection.',
      },
      {
        status: 'Completed',
        timestamp: '2026-11-18T14:10:00.000Z',
        note: 'Replacement rolls delivered and signed off.',
      },
    ],
    createdAt: '2026-11-12T11:00:00.000Z',
    updatedAt: '2026-11-18T14:10:00.000Z',
  },
  {
    id: 'req_05',
    requestId: 'REQ-2026-0043',
    customerId: 'cust_1001',
    requestType: 'General Inquiry',
    subject: 'OEKO-TEX Standard 100 Renewal Certificate Copy',
    description:
      'Need updated 2026-2027 OEKO-TEX compliance certificate for our European buyer audit documentation.',
    product: {
      productName: 'Mill Compliance Documentation',
      fabricType: 'Custom Specification',
      quantity: 1,
      unit: 'Pieces',
      requiredDeliveryDate: '2026-12-15',
    },
    additionalNotes: 'Digital PDF copy is sufficient.',
    contactInfo: {
      contactName: 'Aarav Mehta',
      contactPhone: '+91 90000 00001',
      contactEmail: 'demo.customer@example.com',
    },
    documents: [],
    status: 'Submitted',
    statusHistory: [
      {
        status: 'Submitted',
        timestamp: '2026-12-06T12:20:00.000Z',
        note: 'Request submitted via Customer Portal.',
      },
    ],
    createdAt: '2026-12-06T12:20:00.000Z',
    updatedAt: '2026-12-06T12:20:00.000Z',
  },
  {
    id: 'req_06',
    requestId: 'REQ-2026-0028',
    customerId: 'cust_1001',
    requestType: 'Sample Request',
    subject: 'Custom Metallic Zari Silk Blend Yardage',
    description:
      'Requested custom 2-meter sample strike-off with custom metallic zari border.',
    product: {
      productName: 'Silk Blend Jacquard Zari',
      fabricType: 'Silk Blend',
      quantity: 2,
      unit: 'Meters',
      requiredDeliveryDate: '2026-11-15',
    },
    additionalNotes: 'Custom jacquard card required.',
    contactInfo: {
      contactName: 'Aarav Mehta',
      contactPhone: '+91 90000 00001',
      contactEmail: 'demo.customer@example.com',
    },
    documents: [],
    status: 'Rejected',
    statusHistory: [
      {
        status: 'Submitted',
        timestamp: '2026-11-04T09:00:00.000Z',
        note: 'Sample request logged.',
      },
      {
        status: 'Under Review',
        timestamp: '2026-11-05T11:30:00.000Z',
        note: 'Jacquard loom setup feasibility checked.',
      },
      {
        status: 'Rejected',
        timestamp: '2026-11-06T15:10:00.000Z',
        note: 'Minimum strike-off run for custom jacquard card is 50 meters. Please resubmit with revised MOQ.',
      },
    ],
    createdAt: '2026-11-04T09:00:00.000Z',
    updatedAt: '2026-11-06T15:10:00.000Z',
  },
];

function loadDb() {
  try {
    const raw = localStorage.getItem(DB_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.users) && Array.isArray(parsed.requests)) {
        return parsed;
      }
    }
  } catch {
    // Fallback to seed data if storage is unavailable or corrupted
  }
  const initial = { users: SEED_USERS, requests: SEED_REQUESTS };
  saveDb(initial);
  return initial;
}

function saveDb(db) {
  try {
    localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(db));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

function sanitizeUser(user) {
  if (!user) return null;
  const { password: _removed, ...safeUser } = user;
  return safeUser;
}

function makeResponse(config, status, data) {
  return {
    data,
    status,
    statusText: status === 200 ? 'OK' : status === 201 ? 'Created' : 'Response',
    headers: new AxiosHeaders({ 'content-type': 'application/json' }),
    config,
  };
}

function makeError(config, status, message) {
  const response = {
    data: { success: false, message },
    status,
    statusText: 'Error',
    headers: new AxiosHeaders({ 'content-type': 'application/json' }),
    config,
  };
  return new AxiosError(message, String(status), config, null, response);
}

function parseBody(data) {
  if (!data) return {};
  if (typeof FormData !== 'undefined' && data instanceof FormData) {
    const obj = {};
    const files = [];
    for (const [key, value] of data.entries()) {
      if (value instanceof File) {
        files.push({
          name: value.name,
          size: value.size,
          type: value.type || 'application/octet-stream',
          uploadedAt: new Date().toISOString(),
        });
      } else if (key === 'product' || key === 'contactInfo') {
        try {
          obj[key] = JSON.parse(value);
        } catch {
          obj[key] = value;
        }
      } else {
        obj[key] = value;
      }
    }
    if (files.length > 0) {
      obj.documents = files;
    }
    return obj;
  }
  if (typeof data === 'string') {
    try {
      return JSON.parse(data);
    } catch {
      return {};
    }
  }
  return data;
}

function getAuthUser(config, db) {
  const authHeader =
    config.headers?.Authorization ||
    config.headers?.authorization ||
    (typeof config.headers?.get === 'function' ? config.headers.get('Authorization') : '');

  if (!authHeader || !String(authHeader).startsWith('Bearer ')) {
    return null;
  }
  const token = String(authHeader).replace('Bearer ', '').trim();
  if (!token.startsWith('mock-jwt-')) return null;
  const userId = token.replace('mock-jwt-', '');
  return db.users.find((u) => u.id === userId) || null;
}

export async function mockAxiosAdapter(config) {
  // Subtle latency in browser for realistic loading states; instant in Vitest
  const isTest = import.meta.env.MODE === 'test';
  if (!isTest) {
    await new Promise((resolve) => setTimeout(resolve, 220));
  }

  const method = (config.method || 'get').toLowerCase();
  const rawUrl = config.url || '';
  const path = rawUrl.replace(/^https?:\/\/[^/]+/, '').split('?')[0];
  const db = loadDb();

  // POST /auth/login
  if (method === 'post' && path === '/auth/login') {
    const body = parseBody(config.data);
    const email = (body.email || '').trim().toLowerCase();
    const password = body.password || '';
    const user = db.users.find(
      (u) => u.email.toLowerCase() === email && u.password === password
    );

    if (!user) {
      throw makeError(config, 401, 'Invalid email or password. Please check your credentials.');
    }

    return makeResponse(config, 200, {
      success: true,
      token: `mock-jwt-${user.id}`,
      user: sanitizeUser(user),
    });
  }

  // POST /auth/forgot-password
  if (method === 'post' && path === '/auth/forgot-password') {
    const body = parseBody(config.data);
    if (!body.email) {
      throw makeError(config, 400, 'Please enter your registered email address.');
    }
    return makeResponse(config, 200, {
      success: true,
      message:
        'If an account exists for that email, password reset instructions have been sent.',
    });
  }

  // POST /auth/logout
  if (method === 'post' && path === '/auth/logout') {
    return makeResponse(config, 200, {
      success: true,
      message: 'Session terminated successfully.',
    });
  }

  // Protected routes below require valid Bearer token
  const currentUser = getAuthUser(config, db);
  if (!currentUser) {
    throw makeError(config, 401, 'Your session has expired. Please sign in again.');
  }

  // GET /auth/me
  if (method === 'get' && path === '/auth/me') {
    return makeResponse(config, 200, {
      success: true,
      user: sanitizeUser(currentUser),
    });
  }

  // PUT /auth/profile
  if (method === 'put' && path === '/auth/profile') {
    const body = parseBody(config.data);
    const updated = {
      ...currentUser,
      name: body.name?.trim() || currentUser.name,
      companyName: body.companyName?.trim() || currentUser.companyName,
      phone: body.phone?.trim() || currentUser.phone,
      gstNumber: body.gstNumber !== undefined ? body.gstNumber.trim() : currentUser.gstNumber,
      address: body.address !== undefined ? body.address.trim() : currentUser.address,
    };
    db.users = db.users.map((u) => (u.id === currentUser.id ? updated : u));
    saveDb(db);
    return makeResponse(config, 200, {
      success: true,
      message: 'Customer profile updated successfully.',
      user: sanitizeUser(updated),
    });
  }

  // GET /requests/stats
  if (method === 'get' && path === '/requests/stats') {
    const userRequests = db.requests.filter((r) => r.customerId === currentUser.id);
    const stats = {
      total: userRequests.length,
      pending: userRequests.filter((r) =>
        ['Submitted', 'Under Review', 'Approved'].includes(r.status)
      ).length,
      inProgress: userRequests.filter((r) => r.status === 'In Progress').length,
      completed: userRequests.filter((r) => r.status === 'Completed').length,
      rejected: userRequests.filter((r) => r.status === 'Rejected').length,
    };
    return makeResponse(config, 200, {
      success: true,
      stats,
    });
  }

  // GET /requests
  if (method === 'get' && path === '/requests') {
    const params = config.params || {};
    let items = db.requests.filter((r) => r.customerId === currentUser.id);

    if (params.search && String(params.search).trim()) {
      const q = String(params.search).trim().toLowerCase();
      items = items.filter(
        (r) =>
          r.requestId.toLowerCase().includes(q) ||
          r.subject.toLowerCase().includes(q)
      );
    }

    if (params.status && params.status !== 'All') {
      items = items.filter((r) => r.status === params.status);
    }

    if (params.type && params.type !== 'All') {
      items = items.filter((r) => r.requestType === params.type);
    }

    const sortOrder = params.sortOrder === 'asc' ? 1 : -1;
    items = [...items].sort((a, b) => {
      const da = new Date(a.createdAt).getTime();
      const dbTime = new Date(b.createdAt).getTime();
      return (da - dbTime) * sortOrder;
    });

    const page = Math.max(1, Number(params.page) || 1);
    const limit = Math.max(1, Number(params.limit) || 10);
    const total = items.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const start = (page - 1) * limit;
    const paginated = items.slice(start, start + limit);

    return makeResponse(config, 200, {
      success: true,
      requests: paginated,
      pagination: {
        total,
        page,
        limit,
        totalPages,
      },
    });
  }

  // GET /requests/:id
  if (method === 'get' && path.startsWith('/requests/')) {
    const idParam = decodeURIComponent(path.replace('/requests/', ''));
    const found = db.requests.find(
      (r) =>
        r.customerId === currentUser.id &&
        (r.id === idParam || r.requestId.toLowerCase() === idParam.toLowerCase())
    );
    if (!found) {
      throw makeError(config, 404, `Request "${idParam}" was not found.`);
    }
    return makeResponse(config, 200, {
      success: true,
      request: found,
    });
  }

  // POST /requests
  if (method === 'post' && path === '/requests') {
    const body = parseBody(config.data);
    if (!body.requestType || !body.subject || !body.description) {
      throw makeError(config, 400, 'Request type, subject, and description are required.');
    }

    const now = new Date().toISOString();
    const nextNum = 44 + db.requests.length;
    const requestId = `REQ-2026-00${nextNum}`;
    const newRequest = {
      id: `req_${Date.now()}`,
      requestId,
      customerId: currentUser.id,
      requestType: body.requestType,
      subject: body.subject.trim(),
      description: body.description.trim(),
      product: {
        productName: body.product?.productName?.trim() || '',
        fabricType: body.product?.fabricType || '',
        quantity: Number(body.product?.quantity) || 0,
        unit: body.product?.unit || 'Meters',
        requiredDeliveryDate: body.product?.requiredDeliveryDate || '',
      },
      additionalNotes: body.additionalNotes?.trim() || '',
      contactInfo: {
        contactName: body.contactInfo?.contactName?.trim() || currentUser.name,
        contactPhone: body.contactInfo?.contactPhone?.trim() || currentUser.phone,
        contactEmail: body.contactInfo?.contactEmail?.trim() || currentUser.email,
      },
      documents: Array.isArray(body.documents) ? body.documents : [],
      status: 'Submitted',
      statusHistory: [
        {
          status: 'Submitted',
          timestamp: now,
          note: 'Request submitted via Customer Portal.',
        },
      ],
      createdAt: now,
      updatedAt: now,
    };

    db.requests.unshift(newRequest);
    saveDb(db);

    return makeResponse(config, 201, {
      success: true,
      message: `Request ${requestId} submitted successfully.`,
      request: newRequest,
    });
  }

  throw makeError(config, 404, `Endpoint not found: ${method.toUpperCase()} ${path}`);
}
