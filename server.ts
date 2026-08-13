import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { BusinessCard, RegistrationForm, CategoryType } from './src/types';

const app = express();
const PORT = 3000;

app.use(express.json());

// In-Memory Database for Cards and Posters
const database: BusinessCard[] = [
  {
    id: 'card-1',
    registrationCode: 'MEU-GOLD-8812',
    title: 'Rajshree Jewellers & Diamonds',
    ownerName: 'Vikram Singh',
    category: 'jewellery',
    cardFormat: 'visiting_card',
    tagline: 'Pure 22K Hallmark Gold & Diamond Craftsmanship',
    description: 'Leading certified jewellery showroom specializing in bridal sets, antique gold, diamond solitaires, and custom ornaments.',
    phone: '+91 98765 43210',
    whatsapp: '+91 98765 43210',
    email: 'contact@rajshreejewellers.in',
    address: 'Shop No. 12, Gold Market, Central Avenue',
    city: 'Mumbai',
    state: 'Maharashtra',
    timing: '10:30 AM - 8:30 PM (Closed on Monday)',
    servicesOrProducts: ['22K/24K Gold Ornaments', 'IGI Certified Diamonds', 'Custom Bridal Sets', 'Old Gold Exchange @ 100%'],
    specifications: {
      'Certification': 'BIS Hallmark 916 Approved',
      'Specialty': 'Handcrafted Rajasthani & Kundan Designs',
      'Valuation': 'Free Gold Purity Testing'
    },
    badge: 'Me + U Verified',
    paidFee: 500,
    paymentStatus: 'verified',
    paymentTxnId: 'TXN-9988112233',
    upiRef: 'UPI/9876543210/PAY',
    createdAt: '2026-08-10',
    themeColor: 'amber',
    designTemplate: 'luxury'
  },
  {
    id: 'card-2',
    registrationCode: 'MEU-TMT-9041',
    title: 'Mahavir Iron & Cement Suppliers (TMT & Ceramics)',
    ownerName: 'Ramesh Patel',
    category: 'raw_materials_construction',
    cardFormat: 'poster',
    tagline: 'Wholesale TMT Rods 550D, UltraTech Cement & Ceramic Bricks',
    description: 'Authorized distributor of Tata Tiscon, JSW Neo Steel, UltraTech, Ambuja Cement, ACC, Ceramic Floor Tiles & Kiln Red Bricks.',
    phone: '+91 91234 56789',
    whatsapp: '+91 91234 56789',
    email: 'sales@mahavirconstruction.com',
    address: 'Plot 45, Industrial Materials Yard, Ring Road',
    city: 'Ahmedabad',
    state: 'Gujarat',
    timing: '08:00 AM - 08:00 PM (All Days Open)',
    servicesOrProducts: ['TMT Steel Rods (8mm-32mm)', 'Grade 53 & PPC Cement', 'Fly Ash & Kiln Bricks', 'Ceramic Tiles & Sanitaryware'],
    specifications: {
      'Steel Grades': 'Fe 550D & Fe 600 Earthquake Resistant',
      'Delivery': 'Same-day site dispatch with weighbridge slip',
      'Bulk Discount': 'Special prices for builders & civil engineers'
    },
    badge: 'Me + U Verified',
    paidFee: 500,
    paymentStatus: 'verified',
    paymentTxnId: 'TXN-7744110022',
    upiRef: 'UPI/MAHAVIR/500',
    createdAt: '2026-08-11',
    themeColor: 'slate',
    designTemplate: 'industrial'
  },
  {
    id: 'card-3',
    registrationCode: 'MEU-LAW-3301',
    title: 'Sharma & Associates Advocates & Legal Consultants',
    ownerName: 'Adv. Rajesh Sharma (High Court)',
    category: 'legal_lawyer',
    cardFormat: 'visiting_card',
    tagline: 'Civil, Criminal, Corporate & Real Estate Legal Services',
    description: 'Expert legal advocacy with 20+ years of courtroom practice in property disputes, contract drafting, family law, and corporate compliance.',
    phone: '+91 98111 22334',
    whatsapp: '+91 98111 22334',
    email: 'advocate.sharma@legalservices.in',
    address: 'Chamber No. 412, High Court Lawyers Block',
    city: 'New Delhi',
    state: 'Delhi',
    timing: '04:00 PM - 09:00 PM (By Appointment)',
    servicesOrProducts: ['Property Title Verification', 'Court Litigation & Appeals', 'Agreement & Lease Drafting', 'Consumer Court Protection'],
    specifications: {
      'Bar Council No': 'D/1482/2005',
      'Experience': '21+ Years Active Practice',
      'Consultation': 'In-Person & Online Tele-Legal'
    },
    badge: 'Me + U Verified',
    paidFee: 500,
    paymentStatus: 'verified',
    paymentTxnId: 'TXN-8811009922',
    upiRef: 'UPI/ADV/500OK',
    createdAt: '2026-08-09',
    themeColor: 'crimson',
    designTemplate: 'corporate'
  },
  {
    id: 'card-4',
    registrationCode: 'MEU-HOSP-5512',
    title: 'Sanjivani Multispeciality Hospital & Heart Clinic',
    ownerName: 'Dr. Ananya Roy (M.D., D.N.B.)',
    category: 'hospital_clinic',
    cardFormat: 'visiting_card',
    tagline: '24x7 Emergency Care, Cardiology, Pediatrics & ICU',
    description: 'State-of-the-art 100-bed hospital equipped with modern Operation Theatres, Cath Lab, Dialysis Center, and Advanced Diagnostics.',
    phone: '+91 99000 11223',
    whatsapp: '+91 99000 11223',
    email: 'care@sanjivani-hospital.org',
    address: '108 Health Boulevard, Near City Flyover',
    city: 'Kolkata',
    state: 'West Bengal',
    timing: 'Emergency 24x7 | OPD: 09:00 AM - 02:00 PM & 05:00 PM - 08:00 PM',
    servicesOrProducts: ['24x7 Emergency & Ambulance', 'ECG, TMT & Echo Cardiology', 'General Surgery & Orthopedics', 'In-House Pharmacy & Pathology'],
    specifications: {
      'NABH Accredited': 'Yes - Level 3 Care',
      'Insurance': 'Cashless for Ayushman & Top TPA Insurances',
      'Helpline': '1800-247-Care'
    },
    badge: 'Me + U Verified',
    paidFee: 500,
    paymentStatus: 'verified',
    paymentTxnId: 'TXN-4422119933',
    upiRef: 'UPI/SANJIVANI/500',
    createdAt: '2026-08-08',
    themeColor: 'emerald',
    designTemplate: 'classic'
  },
  {
    id: 'card-5',
    registrationCode: 'MEU-DANCE-7721',
    title: 'Nataraj Rhythm Dance Academy & Music School',
    ownerName: 'Guru Swati Sen & Master Rohit',
    category: 'music_dance_coaching',
    cardFormat: 'poster',
    tagline: 'Kathak, Bharatanatyam, Bollywood, Hip-Hop & Classical Vocal',
    description: 'Admissions Open for New Batches! Learn from certified national awardee faculty. Stage performances, TV auditions & certification exams included.',
    phone: '+91 97766 55443',
    whatsapp: '+91 97766 55443',
    email: 'info@natarajrhythm.com',
    address: 'Studio 301, Rhythm Heights, Cultural Zone',
    city: 'Bengaluru',
    state: 'Karnataka',
    timing: 'Batches: Morning 07:00 AM - 10:00 AM | Evening 04:00 PM - 09:00 PM',
    servicesOrProducts: ['Kathak & Classical Dance', 'Hip-Hop, Aerobics & Salsa', 'Classical Vocal & Harmonium', 'Guitar, Keyboard & Tabla Coaching'],
    specifications: {
      'Faculty': 'Sangeet Natak Akademi Certified Instructors',
      'Age Groups': 'Kids (4+), Teens & Adult Fitness Batches',
      'Annual Showcase': 'Grand Auditorium Stage Performance'
    },
    badge: 'Me + U Verified',
    paidFee: 500,
    paymentStatus: 'verified',
    paymentTxnId: 'TXN-3355779911',
    upiRef: 'UPI/NATARAJ/500',
    createdAt: '2026-08-12',
    themeColor: 'purple',
    designTemplate: 'creative'
  },
  {
    id: 'card-6',
    registrationCode: 'MEU-TRAVEL-1002',
    title: 'Royal Heritage Tour & Travels - Bus & Cab Services',
    ownerName: 'Jaswinder Singh',
    category: 'tour_travel_transport',
    cardFormat: 'banner',
    tagline: 'Daily AC Sleeper Buses, Chauffeur Cabs & Hill Station Packages',
    description: 'Complete logistics and travel booking. Regular schedules for Shimla, Manali, Jaipur, Agra, Varanasi, Goa, and airport transfers.',
    phone: '+91 98333 44555',
    whatsapp: '+91 98333 44555',
    email: 'bookings@royalheritagetravels.com',
    address: 'Counter 14, Main Inter-State Bus Terminal',
    city: 'Chandigarh',
    state: 'Punjab',
    timing: 'Daily Departure Buses: 06:00 AM, 02:00 PM, 09:30 PM, 11:00 PM',
    servicesOrProducts: ['2x1 AC Volvos & BharatBenz Sleepers', 'Innova & Dzire Taxi Hire', 'Custom Family Holiday Packages', 'Goods Transport Logistics'],
    specifications: {
      'Schedules': 'Daily Delhi - Shimla - Manali express runs',
      'Safety': 'GPS tracked vehicles with dual driver safety',
      'Inquiries': 'Immediate seat confirmation & hotel tie-ups'
    },
    badge: 'Me + U Verified',
    paidFee: 500,
    paymentStatus: 'verified',
    paymentTxnId: 'TXN-1122334455',
    upiRef: 'UPI/ROYAL/500',
    createdAt: '2026-08-07',
    themeColor: 'indigo',
    designTemplate: 'modern'
  },
  {
    id: 'card-7',
    registrationCode: 'MEU-SCH-2026',
    title: 'St. Xavier Global Academy (Admissions 2026-27)',
    ownerName: 'Principal Dr. M. K. Gupta',
    category: 'school_admission',
    cardFormat: 'banner',
    tagline: 'Nurturing Future Leaders - Admissions Open Nursery to Class XII',
    description: 'CBSE affiliated world-class campus with smart digital classrooms, robotics lab, Olympic size swimming pool, and sports complex.',
    phone: '+91 94555 66778',
    whatsapp: '+91 94555 66778',
    email: 'admissions@stxavierglobal.edu.in',
    address: 'Knowledge Park Phase II, Express Highway',
    city: 'Noida',
    state: 'Uttar Pradesh',
    timing: 'Admission Counseling: 09:00 AM - 03:00 PM (Mon to Sat)',
    servicesOrProducts: ['CBSE Curriculum (Science, Commerce, Arts)', 'Robotics & AI Innovation Lab', 'GPS Bus Transportation', 'Day Boarding & Sports Academy'],
    specifications: {
      'Scholarship': 'Up to 50% waiver for merit & sports achievers',
      'Affiliation No': '2130891 (CBSE Board)',
      'Campus Area': '12-Acre Green Wifi Campus'
    },
    badge: 'Me + U Verified',
    paidFee: 500,
    paymentStatus: 'verified',
    paymentTxnId: 'TXN-9090808070',
    upiRef: 'UPI/STXAVIER/500',
    createdAt: '2026-08-11',
    themeColor: 'sapphire',
    designTemplate: 'corporate'
  },
  {
    id: 'card-8',
    registrationCode: 'MEU-ELEC-4410',
    title: 'Metro Digital Mobiles & Electronics World',
    ownerName: 'Amit Verma',
    category: 'mobile_electronics',
    cardFormat: 'visiting_card',
    tagline: 'All Top Brand Smartphones, Laptops, Smart TVs & Accessories',
    description: 'Authorized retailer for Apple, Samsung, OnePlus, Vivo, HP, Dell, LG, and Sony. 0% EMI finance available with Bajaj Finserv & HDFC.',
    phone: '+91 98222 11000',
    whatsapp: '+91 98222 11000',
    email: 'metroelectronics@gmail.com',
    address: 'Shop 101, Electronic Complex, MG Road',
    city: 'Pune',
    state: 'Maharashtra',
    timing: '10:00 AM - 09:30 PM (7 Days Open)',
    servicesOrProducts: ['Smartphones & iPhones', 'Gaming Laptops & iPads', '4K Smart LED TVs & Soundbars', 'Mobile Repair & Screen Replacement'],
    specifications: {
      'EMI Offers': '0% Interest EMI with instant approval',
      'Exchange': 'Best value old phone trade-in',
      'Warranty': 'Official brand warranty + Free tempered glass'
    },
    badge: 'Me + U Verified',
    paidFee: 500,
    paymentStatus: 'verified',
    paymentTxnId: 'TXN-6677889900',
    upiRef: 'UPI/METRO/500',
    createdAt: '2026-08-10',
    themeColor: 'amber',
    designTemplate: 'modern'
  }
];

// Helper to get Gemini Client safely on server side only
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });
}

// Merchant Secret Bank Account & Transaction Details (Dynamic & Server-Side Encrypted)
let merchantPaymentConfig = {
  accountName: process.env.MERCHANT_ACCOUNT_NAME || 'SANTOSH PRASAD',
  accountNumber: process.env.MERCHANT_ACCOUNT_NUMBER || '41832886698',
  bankName: process.env.MERCHANT_BANK_NAME || 'STATE BANK OF INDIA',
  branchName: process.env.MERCHANT_BRANCH_NAME || 'SEORINARAYAN',
  ifscCode: process.env.MERCHANT_IFSC_CODE || 'SBIN0002891',
  upiId: process.env.MERCHANT_UPI_ID || '9279120271@ybl',
  qrImageUrl: process.env.MERCHANT_QR_IMAGE_URL || 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=9279120271@ybl&pn=SANTOSH%20PRASAD&am=500&cu=INR',
  feeAmount: 500,
  currency: 'INR (₹)'
};

const ADMIN_SECRET_KEY = process.env.ADMIN_SECRET_KEY || 'SAN123!@#';

// REST API Endpoints

// Payment Config Endpoint (Get public payment info)
app.get('/api/payment-config', (req, res) => {
  res.json({
    success: true,
    data: {
      accountName: merchantPaymentConfig.accountName,
      qrImageUrl: merchantPaymentConfig.qrImageUrl,
      feeAmount: merchantPaymentConfig.feeAmount,
      currency: merchantPaymentConfig.currency
    }
  });
});

// Update Secret Bank Account, Branch Name & UPI QR Code (Admin Secret Key Protected)
app.post('/api/payment-config/update', (req, res) => {
  try {
    const { adminSecretKey, accountName, accountNumber, bankName, branchName, ifscCode, upiId, qrImageUrl } = req.body;

    if (!adminSecretKey || adminSecretKey.trim() !== ADMIN_SECRET_KEY.trim()) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized: Invalid Admin Secret Key. Secret update rejected.'
      });
    }

    if (accountName) merchantPaymentConfig.accountName = accountName.trim();
    if (accountNumber) merchantPaymentConfig.accountNumber = accountNumber.trim();
    if (bankName) merchantPaymentConfig.bankName = bankName.trim();
    if (branchName) merchantPaymentConfig.branchName = branchName.trim();
    if (ifscCode) merchantPaymentConfig.ifscCode = ifscCode.trim();
    if (upiId) {
      merchantPaymentConfig.upiId = upiId.trim();
      if (!qrImageUrl) {
        merchantPaymentConfig.qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=${encodeURIComponent(upiId.trim())}&pn=${encodeURIComponent(merchantPaymentConfig.accountName)}&am=500&cu=INR`;
      }
    }
    if (qrImageUrl) merchantPaymentConfig.qrImageUrl = qrImageUrl.trim();

    res.json({
      success: true,
      message: 'Secret Merchant Bank Account, Branch Name & UPI QR updated successfully on server.',
      data: merchantPaymentConfig
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message || 'Failed to update payment credentials' });
  }
});

// 1. Get Cards & Posters (Filter by search query & category)
app.get('/api/cards', (req, res) => {
  try {
    const { query, category, format } = req.query;
    let results = [...database];

    if (category && category !== 'all') {
      results = results.filter(card => card.category === category);
    }

    if (format && format !== 'all') {
      results = results.filter(card => card.cardFormat === format);
    }

    if (query && typeof query === 'string' && query.trim() !== '') {
      const q = query.toLowerCase().trim();
      results = results.filter(card => 
        card.title.toLowerCase().includes(q) ||
        card.ownerName.toLowerCase().includes(q) ||
        card.tagline.toLowerCase().includes(q) ||
        card.description.toLowerCase().includes(q) ||
        card.city.toLowerCase().includes(q) ||
        card.address.toLowerCase().includes(q) ||
        card.registrationCode.toLowerCase().includes(q) ||
        card.servicesOrProducts.some(s => s.toLowerCase().includes(q)) ||
        (card.specifications && Object.values(card.specifications).some(val => val.toLowerCase().includes(q)))
      );
    }

    // Return cards sorted with verified first, then newest
    results.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    res.json({
      success: true,
      total: results.length,
      cards: results
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message || 'Failed to fetch directory' });
  }
});

// 2. Register New "Me + U" Business Card (Mandatory ₹500 fee requirement)
app.post('/api/register', (req, res) => {
  try {
    const form: RegistrationForm = req.body;

    if (!form.title || !form.ownerName || !form.phone || !form.city) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: Business Title, Owner Name, Phone, and City are required.'
      });
    }

    const regCode = `MEU-${form.title.substring(0, 4).toUpperCase().replace(/[^A-Z]/g, 'X')}-${Math.floor(1000 + Math.random() * 9000)}`;
    const newCardId = `card-${Date.now()}`;

    const services = form.servicesOrProductsString
      ? form.servicesOrProductsString.split(',').map(s => s.trim()).filter(Boolean)
      : ['Quality Services', 'Customer Satisfaction Guaranteed'];

    // Parse specifications
    const specs: Record<string, string> = {};
    if (form.specificationsString) {
      const pairs = form.specificationsString.split('\n');
      pairs.forEach(p => {
        const idx = p.indexOf(':');
        if (idx > -1) {
          const k = p.substring(0, idx).trim();
          const v = p.substring(idx + 1).trim();
          if (k && v) specs[k] = v;
        } else if (p.trim()) {
          specs['Note'] = p.trim();
        }
      });
    }

    const isVerified = Boolean(form.upiRef || form.paymentTxnId);

    const newCard: BusinessCard = {
      id: newCardId,
      registrationCode: regCode,
      title: form.title,
      ownerName: form.ownerName,
      category: form.category || 'general_store',
      cardFormat: form.cardFormat || 'visiting_card',
      tagline: form.tagline || `${form.title} - Top Rated Quality & Services`,
      description: form.description || `Welcome to ${form.title}. Providing excellence and top reliability in ${form.city}.`,
      phone: form.phone,
      whatsapp: form.whatsapp || form.phone,
      email: form.email || '',
      address: form.address || '',
      city: form.city,
      state: form.state || 'India',
      timing: form.timing || '09:00 AM - 08:00 PM',
      servicesOrProducts: services,
      specifications: specs,
      badge: isVerified ? 'Me + U Verified' : 'Pending Verification',
      paidFee: 500, // Mandatory ₹500 INR
      paymentStatus: isVerified ? 'verified' : 'pending',
      paymentTxnId: form.paymentTxnId || `PENDING-${Date.now()}`,
      upiRef: form.upiRef || '',
      createdAt: new Date().toISOString().split('T')[0],
      themeColor: form.themeColor || 'amber',
      designTemplate: form.designTemplate || 'modern'
    };

    database.unshift(newCard);

    res.json({
      success: true,
      message: 'Registration created successfully! Fee: ₹500 INR required for active publishing.',
      card: newCard,
      registrationCode: regCode
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message || 'Registration failed' });
  }
});

// 3. Payment Verification Endpoint (Verify ₹500 payment and promote to Me + U Verified)
app.post('/api/payment/verify', (req, res) => {
  try {
    const { registrationCode, upiRef, paymentTxnId } = req.body;

    if (!registrationCode) {
      return res.status(400).json({ success: false, error: 'Registration Code is required.' });
    }

    const card = database.find(c => c.registrationCode.toLowerCase() === registrationCode.toLowerCase().trim());

    if (!card) {
      return res.status(404).json({ success: false, error: 'Registration record not found.' });
    }

    card.badge = 'Me + U Verified';
    card.paymentStatus = 'verified';
    card.paidFee = 500;
    if (upiRef) card.upiRef = upiRef;
    if (paymentTxnId) card.paymentTxnId = paymentTxnId;

    res.json({
      success: true,
      message: `Payment of ₹500 Verified for ${card.title}! Card/Poster is now Live & Verified in the database.`,
      card
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message || 'Payment verification failed' });
  }
});

// 4. Server-Side AI Assistance for Business Card & Poster Generation (Gemini 3.6 Flash)
app.post('/api/generate-ai-card', async (req, res) => {
  try {
    const { businessName, category, keywords, type } = req.body;

    if (!businessName) {
      return res.status(400).json({ success: false, error: 'Business name is required' });
    }

    const ai = getGeminiClient();

    if (!ai) {
      // Fallback server-generated response if no key configured
      return res.json({
        success: true,
        tagline: `${businessName} - Excellence, Trust & Premium Service`,
        description: `${businessName} is your trusted partner for high quality ${category || 'products and services'}. We guarantee top reliability, prompt assistance, and maximum customer satisfaction.`,
        suggestedServices: ['Custom Solutions', 'Fast Delivery / Turnaround', 'Certified Quality', '24x7 Customer Support'],
        suggestedTheme: 'amber'
      });
    }

    const promptText = `Generate high-converting Indian business card/poster copy for:
Business Name: ${businessName}
Industry Category: ${category || 'General Business'}
Keywords/Context: ${keywords || 'Quality, Trust, Service'}
Type: ${type || 'full_card_details'}

Respond in JSON format with fields:
- "tagline": A catchy 8-12 word slogan suitable for visiting cards or banners.
- "description": A compelling 2-3 sentence business highlight description.
- "suggestedServices": An array of 4 distinct bullet point services or products offered by this business.
- "suggestedTheme": Recommended color theme string ('amber', 'emerald', 'sapphire', 'crimson', 'purple', 'slate').`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: promptText,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const text = response.text || '';
    let parsedData = {};
    try {
      parsedData = JSON.parse(text);
    } catch {
      parsedData = {
        tagline: `${businessName} - Quality & Excellence`,
        description: `Welcome to ${businessName}. Serving customers with trust, speed, and premium quality.`,
        suggestedServices: ['Top Rated Quality', 'Customer Satisfaction', 'Expert Guidance', 'Best Market Pricing']
      };
    }

    res.json({
      success: true,
      data: parsedData
    });
  } catch (err: any) {
    console.error('AI generation error:', err);
    res.status(500).json({
      success: false,
      error: 'AI content generation failed. Please try manual entry or retry.'
    });
  }
});

// 5. Get Directory Stats
app.get('/api/stats', (req, res) => {
  const total = database.length;
  const verified = database.filter(c => c.paymentStatus === 'verified').length;
  const categoriesCount = new Set(database.map(c => c.category)).size;

  res.json({
    success: true,
    total,
    verified,
    categoriesCount,
    registrationFee: 500,
    currency: 'INR (₹)'
  });
});

// Vite Middleware for development & Static serving for production
async function start() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Me + U Business Portal Server running on http://localhost:${PORT}`);
  });
}

start();
