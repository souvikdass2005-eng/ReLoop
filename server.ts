import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import { Listing, CircularPassport, Message, EcoChallenge, UserStats } from './src/types.js';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry User-Agent and grace checks
const apiKey = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;
if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
  try {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
    console.log('Gemini GenAI client successfully initialized.');
  } catch (err) {
    console.error('Error initializing Gemini client:', err);
  }
} else {
  console.log('Gemini API key is missing or default. Falling back to high-fidelity simulated calculator.');
}

// ----------------------------------------------------
// DB / Local State Simulation
// ----------------------------------------------------
let userStats: UserStats = {
  id: 'usr_current',
  name: 'Alex Rivera',
  email: 'souvikdass2005@gmail.com',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCX0HeusgRIhWN4exC3w3FqdDzR0LDjDxr-SBW8Kw6l2f47u38Q_rke-QT5qsg_qTOjTMSa9iTqLLVao4dYeKA7EwXLRF3TP0XQbeQf8Y4ZMj9_Cf64LmYoLtFllgIoRVAaXy_vbfTfYfrUDClghiTVQJGZCRUHWOSJ3VfstZFUg0DExaPAY4nksORftZE1fWrBD7XCSMkXwStY6it7_vIOnNxeC9dVzJ0VPyLgGCuCk_yxMCPLCPQdAdKzeqFuaUit1RTOhAA9zg',
  repScore: 4.95,
  ecoRank: 'Circular Champion',
  itemsReused: 14,
  wasteDiverted: 112.5,
  carbonSaved: 385,
  moneyEarned: 640,
  moneySaved: 480,
  xp: 2450,
  badges: ['Eco Hero', 'Zero Waste Scholar', 'Verified Pioneer', 'Upcycle Master']
};

let baseChallenges: EcoChallenge[] = [
  {
    id: 'ch_1',
    title: 'Zero Waste Week',
    description: 'Avoid buying anything new for 7 days. Buy at least 2 pre-loved items instead.',
    targetValue: 2,
    currentValue: 1,
    unit: 'items',
    xpReward: 300,
    completed: false,
    badge: 'Eco Warrior'
  },
  {
    id: 'ch_2',
    title: 'CO2 Champion',
    description: 'Divert 100kg of total lifetime carbon emissions by swapping or buying circular items.',
    targetValue: 100,
    currentValue: 100,
    unit: 'kg CO2',
    xpReward: 500,
    completed: true,
    badge: 'Carbon Elite'
  },
  {
    id: 'ch_3',
    title: 'Expert Revival',
    description: 'Submit an upcycling history or logging details for an item in the Repair Hub.',
    targetValue: 1,
    currentValue: 0,
    unit: 'posts',
    xpReward: 250,
    completed: false,
    badge: 'Repair Guru'
  }
];

let basePassports: Record<string, CircularPassport> = {
  'lst_eames': {
    id: 'pass_eames',
    ownershipHistory: [
      { ownerName: 'Sotheby Vintage Imports', date: '2019-04-12', action: 'Acquired vintage piece' },
      { ownerName: 'Julian Sterling', date: '2021-08-30', action: 'Purchased for executive study' },
      { ownerName: 'Sofia Martinez', date: '2024-02-15', action: 'Restored and verified leather details' }
    ],
    repairHistory: [
      { date: '2024-02-10', description: 'Re-oiled native walnut shell and treated genuine leather seating with natural extracts', cost: 120, expert: 'Milano Leather & Wood Lab' }
    ],
    materialAssessment: 'Composed of 75% solid premium American walnut veneer, 20% recycled high-grade leather upholstery, and 5% aluminum alloy castings.',
    lifecycleTimeline: [
      { title: 'Assembled in Grand Rapids', date: '1984-06-15', type: 'creation', desc: 'Crafted using hand-pressed lumber and heavy castings.' },
      { title: 'Full Verification', date: '2024-02-16', type: 'verification', desc: 'Seal of circular compliance issued with Grade A material integrity.' }
    ]
  },
  'lst_fuji': {
    id: 'pass_fuji',
    ownershipHistory: [
      { ownerName: 'Fuji Direct Tokyo', date: '2020-03-01', action: 'Manufactured and certified' },
      { ownerName: 'Kenji Sato', date: '2020-05-18', action: 'Initial purchase' },
      { ownerName: 'Marcus Chen', date: '2023-11-22', action: 'Traded in via ReLoop' }
    ],
    repairHistory: [],
    materialAssessment: 'Magnesium alloy frame with optical elements containing rare earth glass. Highly modular layout allows easy element replacement.',
    lifecycleTimeline: [
      { title: 'Manufactured', date: '2020-03-01', type: 'creation', desc: 'High-precision engineering of optics and retro layout.' },
      { title: 'Optics Deep Clean', date: '2023-11-23', type: 'repair', desc: 'Sensor cleaned and dust particles cleared perfectly.' }
    ]
  },
  'lst_patagonia': {
    id: 'pass_patagonia',
    ownershipHistory: [
      { ownerName: 'Patagonia Flagship Co.', date: '2021-10-05', action: 'Initial retail distribution' }
    ],
    repairHistory: [
      { date: '2023-12-04', description: 'Repaired front zipper closure mechanism', cost: 15, expert: 'Patagonia Worn Wear Service' }
    ],
    materialAssessment: '100% recycled polyester fleece made from post-consumer PET plastic bottles.',
    lifecycleTimeline: [
      { title: 'Fleece Extruded', date: '2021-07-20', type: 'creation', desc: 'Synthesized from recycled water bottles in circular textile mill.' }
    ]
  }
};

let listings: Listing[] = [
  {
    id: 'lst_eames',
    title: 'Eames Style Lounge Chair & Ottoman',
    description: 'A genuine icon of mid-century aesthetics. Features real walnut shells and hand-tailored premium natural leather upholstery. Reconditioned with organic wood beeswax and natural structural oils.',
    price: 850,
    category: 'Furniture',
    condition: 'Very Good',
    type: 'Buy',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCpgETyq6UyQpvqP20IejAYfmDwVhkHjfBBGMKm2ehsR199Lbc-MTNTlwBfaTuu6VGPvQMEepBUcffOHECY1k5yIuK_In5qXrvjLdphicbqAIM7lXEbP1XV9e3HZsjbT1eBFgajGehcL8roUfWaHxSimOx0pJshZJqhjWIIevAF7_gpW5iCvwBhwQMuUUBvDGWs4k0CzILMXUoxMziaGuB5p1-o-TSwA0CTaBcLWnbzXLCzssvZx1TElGzslhltx6Dgu56CyKqsSA',
    sustainabilityScore: 92,
    carbonSaved: 45,
    waterSaved: 850,
    wastePrevented: 32,
    sellerId: 'usr_sofia',
    sellerName: 'Sarah Jenkins',
    sellerAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCX0HeusgRIhWN4exC3w3FqdDzR0LDjDxr-SBW8Kw6l2f47u38Q_rke-QT5qsg_qTOjTMSa9iTqLLVao4dYeKA7EwXLRF3TP0XQbeQf8Y4ZMj9_Cf64LmYoLtFllgIoRVAaXy_vbfTfYfrUDClghiTVQJGZCRUHWOSJ3VfstZFUg0DExaPAY4nksORftZE1fWrBD7XCSMkXwStY6it7_vIOnNxeC9dVzJ0VPyLgGCuCk_yxMCPLCPQdAdKzeqFuaUit1RTOhAA9zg',
    sellerRep: 4.9,
    createdAt: '2026-06-01T08:00:00Z',
    passport: basePassports['lst_eames']
  },
  {
    id: 'lst_fuji',
    title: 'Fujifilm X100V Premium Retro Compact Camera',
    description: 'The beloved mechanical viewfinder camera in stunning mint condition. Includes solid metal lens hood, lens cap, leather strap, and third-party wood grip support. Highly durable design that holds resale value indefinitely.',
    price: 1200,
    category: 'Electronics',
    condition: 'Like New',
    type: 'Buy',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDUTQ1FvTliRz92UCt5LUObPcBV5F8oW678DqamXOFD8lWiQYijPJHEuo254QiBLKUftzLRkE2l5HCN4fXwIuIhOwnRKb5Woqx6L6xIq_c21n6IKLqh8Se1YDTYX82YFVN96osonlAIE3_n4h_mpr6m05oZJ1cA7z-jlILj9ctQKxEi7U0Hm6cKcRwXH4xS-hyKsBZv9wxyVcszVl7CzSk7kgRjLE1Xw7qk3dQNHIiD5MirtbRRwlYSm8tcQXmYhha1SVf6Tf4Lg',
    sustainabilityScore: 85,
    carbonSaved: 12,
    waterSaved: 320,
    wastePrevented: 1.8,
    sellerId: 'usr_marcus',
    sellerName: 'Marcus Chen',
    sellerAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBViRBK4QkdBEVj9i9BdDbE_n3Q-_GHpT0i1Zs0kJEhyZG9IvM8qOWLLGttd5Ht2Vj3M-XADMZX4JnWz4dUUO7deGM5PAHXr1Mjs8ImqX7-74JfXdXUAxUicn_wlPsM798owW5qzQePT6-dxL9OeV657Yp-qczt7FOh-aySRCVaIcwzq4VJv99y_OC0yZBWpZM0vUGRTiAB94edaKHETxrAacR7it7QUMw7tEm3H4vH866B1OVStVqmI4ALZx6-lE6AhkiMU4I2-A',
    sellerRep: 4.8,
    createdAt: '2026-06-03T10:15:00Z',
    passport: basePassports['lst_fuji']
  },
  {
    id: 'lst_patagonia',
    title: 'Patagonia Synchilla Fleece Snap-T Pullover',
    description: 'Made of remarkably warm, light, and durable post-consumer recycled polyester fleece. Perfect layer for cool urban commutes. Features the iconic snap throat pocket and contrasting green color borders.',
    price: 80,
    category: 'Fashion',
    condition: 'Very Good',
    type: 'Swap',
    image: 'https://images.unsplash.com/photo-1593032465175-481ac7f401a0?auto=format&fit=crop&q=80&w=600',
    sustainabilityScore: 95,
    carbonSaved: 8,
    waterSaved: 2450,
    wastePrevented: 0.9,
    sellerId: 'usr_marcus',
    sellerName: 'Marcus Chen',
    sellerAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBViRBK4QkdBEVj9i9BdDbE_n3Q-_GHpT0i1Zs0kJEhyZG9IvM8qOWLLGttd5Ht2Vj3M-XADMZX4JnWz4dUUO7deGM5PAHXr1Mjs8ImqX7-74JfXdXUAxUicn_wlPsM798owW5qzQePT6-dxL9OeV657Yp-qczt7FOh-aySRCVaIcwzq4VJv99y_OC0yZBWpZM0vUGRTiAB94edaKHETxrAacR7it7QUMw7tEm3H4vH866B1OVStVqmI4ALZx6-lE6AhkiMU4I2-A',
    sellerRep: 4.8,
    createdAt: '2026-06-05T12:00:00Z',
    passport: basePassports['lst_patagonia']
  },
  {
    id: 'lst_bike',
    title: 'Specialized Sirrus Recycled Urban Bicycle',
    description: 'A modern agile road bicycle made of upcycled alloy and restored components. Fully tuned brakes and brand new recycled rubber gravel tires.',
    price: 320,
    category: 'Sports',
    condition: 'Good',
    type: 'Buy',
    image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=600',
    sustainabilityScore: 90,
    carbonSaved: 48,
    waterSaved: 1100,
    wastePrevented: 14,
    sellerId: 'usr_julia',
    sellerName: 'Julia Sterling',
    sellerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120',
    sellerRep: 4.7,
    createdAt: '2026-06-07T14:30:00Z',
    passport: {
      id: 'pass_bike',
      ownershipHistory: [
        { ownerName: 'Initial Assembly', date: '2018-02-12', action: 'Manufactured' }
      ],
      repairHistory: [
        { date: '2026-05-10', description: 'Rebuilt alloy hubs, checked bottom bracket, installed recycled compound tires', cost: 75, expert: 'ReLoop Repair Partner' }
      ],
      materialAssessment: '60% aluminum frame, 30% recycled rubber tires, 10% premium steel chains.',
      lifecycleTimeline: [
        { title: 'Tuned up', date: '2026-05-10', type: 'repair', desc: 'Restored to like-new shifting alignment' }
      ]
    }
  }
];

let chats: Message[] = [
  {
    id: 'msg_1',
    chatId: 'chat_marcus_fuji',
    senderId: 'usr_marcus',
    senderName: 'Marcus Chen',
    senderAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBViRBK4QkdBEVj9i9BdDbE_n3Q-_GHpT0i1Zs0kJEhyZG9IvM8qOWLLGttd5Ht2Vj3M-XADMZX4JnWz4dUUO7deGM5PAHXr1Mjs8ImqX7-74JfXdXUAxUicn_wlPsM798owW5qzQePT6-dxL9OeV657Yp-qczt7FOh-aySRCVaIcwzq4VJv99y_OC0yZBWpZM0vUGRTiAB94edaKHETxrAacR7it7QUMw7tEm3H4vH866B1OVStVqmI4ALZx6-lE6AhkiMU4I2-A',
    recipientId: 'usr_current',
    text: 'Hi Alex! The Fuji X100V is absolutely in pristine condition. I can throw in my spare leather strap too if you want to swap/buy.',
    createdAt: '2026-06-11T16:40:00Z',
    listingTitle: 'Fujifilm X100V Premium Retro Compact Camera',
    listingId: 'lst_fuji'
  }
];

// Helper calculations for dynamic scores when Gemini is default/missing
function estimateSustainabilityScore(cat: string, cond: string): { score: number; carbon: number; water: number; waste: number } {
  let score = 80;
  let carbon = 10;
  let water = 200;
  let waste = 2.0;

  switch (cat) {
    case 'Electronics':
      score = cond === 'Like New' ? 82 : 88;
      carbon = 35;
      water = 600;
      waste = 1.9;
      break;
    case 'Furniture':
      score = cond === 'New' ? 84 : 93;
      carbon = 65;
      water = 1200;
      waste = 28.5;
      break;
    case 'Fashion':
      score = 96;
      carbon = 9;
      water = 2700;
      waste = 0.8;
      break;
    case 'Books':
      score = 99;
      carbon = 2.5;
      water = 150;
      waste = 0.5;
      break;
    case 'Sports':
      score = 91;
      carbon = 38;
      water = 800;
      waste = 8.5;
      break;
    default:
      score = 88;
      carbon = 15;
      water = 400;
      waste = 3.0;
  }
  return { score, carbon, water, waste };
}

// ----------------------------------------------------
// API routes
// ----------------------------------------------------

// Get listings with advanced custom filters
app.get('/api/listings', (req, res) => {
  const { cat, search, condition, type, minPrice, maxPrice } = req.query;
  let filtered = [...listings];

  if (cat && cat !== 'All') {
    filtered = filtered.filter(item => item.category === cat);
  }
  if (condition) {
    filtered = filtered.filter(item => item.condition === condition);
  }
  if (type) {
    filtered = filtered.filter(item => item.type === type);
  }
  if (minPrice) {
    filtered = filtered.filter(item => item.price >= Number(minPrice));
  }
  if (maxPrice) {
    filtered = filtered.filter(item => item.price <= Number(maxPrice));
  }
  if (search) {
    const query = String(search).toLowerCase();
    filtered = filtered.filter(item => 
      item.title.toLowerCase().includes(query) || 
      item.description.toLowerCase().includes(query)
    );
  }

  res.json(filtered);
});

// Create new product listing
app.post('/api/listings', (req, res) => {
  const { title, description, price, category, condition, type, image, sustainabilityScore, carbonSaved, waterSaved, wastePrevented } = req.body;

  if (!title || !price || !category) {
    return res.status(400).json({ error: 'Missing title, price or category.' });
  }

  // Calculate default values if not explicitly set
  const estimation = estimateSustainabilityScore(category, condition || 'Very Good');

  const newId = `lst_${Date.now()}`;
  const newListing: Listing = {
    id: newId,
    title,
    description: description || 'No description provided.',
    price: Number(price),
    category,
    condition: condition || 'Very Good',
    type: type || 'Buy',
    image: image || 'https://images.unsplash.com/photo-1481349518771-20055b2a7b24?auto=format&fit=crop&q=80&w=600',
    sustainabilityScore: Number(sustainabilityScore) || estimation.score,
    carbonSaved: Number(carbonSaved) || estimation.carbon,
    waterSaved: Number(waterSaved) || estimation.water,
    wastePrevented: Number(wastePrevented) || estimation.waste,
    sellerId: 'usr_current',
    sellerName: userStats.name,
    sellerAvatar: userStats.avatar,
    sellerRep: userStats.repScore,
    createdAt: new Date().toISOString(),
    passport: {
      id: `pass_${Date.now()}`,
      ownershipHistory: [
        { ownerName: userStats.name, date: new Date().toISOString().substring(0, 10), action: 'Created Listing' }
      ],
      repairHistory: [],
      materialAssessment: 'Standard circular material. Upcyclable structure designed to keep valuable elements out of domestic waste streams.',
      lifecycleTimeline: [
        { title: 'Listed on ReLoop', date: new Date().toISOString(), type: 'creation', desc: 'Made available to circular swapping networks.' }
      ]
    }
  };

  listings.unshift(newListing);
  res.status(201).json(newListing);
});

// Buy or swap an item (circular purchase updates the global score & game state!)
app.post('/api/listings/buy', (req, res) => {
  const { listingId } = req.body;
  const itemIndex = listings.findIndex(l => l.id === listingId);
  if (itemIndex === -1) {
    return res.status(404).json({ error: 'Listing not found.' });
  }

  const item = listings[itemIndex];

  // Increment user stats actively
  userStats.itemsReused += 1;
  userStats.wasteDiverted += item.wastePrevented;
  userStats.carbonSaved += item.carbonSaved;
  userStats.xp += 150;

  if (item.type === 'Buy') {
    userStats.moneySaved += Math.round(item.price * 0.4); // Estimate 40% saved vs buying new
  }

  // Check challenges
  baseChallenges = baseChallenges.map(ch => {
    if (ch.id === 'ch_1' && !ch.completed) {
      const nextVal = ch.currentValue + 1;
      return {
        ...ch,
        currentValue: nextVal,
        completed: nextVal >= ch.targetValue
      };
    }
    return ch;
  });

  // Create systematic message that order is submitted
  chats.push({
    id: `msg_${Date.now()}`,
    chatId: `chat_${item.sellerId}_${item.id}`,
    senderId: 'usr_current',
    senderName: userStats.name,
    senderAvatar: userStats.avatar,
    recipientId: item.sellerId,
    text: `💚 Circular Request! I would like to ${item.type.toLowerCase()} your "${item.title}". Let's arrange a safe sustainable meetup or transaction details.`,
    createdAt: new Date().toISOString(),
    listingTitle: item.title,
    listingId: item.id
  });

  // Remove state after transaction to keep mock clean, or label it
  listings.splice(itemIndex, 1);

  res.json({
    message: 'Success! Your second-life product trade has been initialized. Eco-stats updated.',
    userStats,
    challenges: baseChallenges
  });
});

// Gemini-Powered Product Listing and Resale Pricing Intelligent Expert
app.post('/api/listings/ai-assist', async (req, res) => {
  const { keyword, category, condition } = req.body;
  if (!keyword) {
    return res.status(400).json({ error: 'Missing product keyword context.' });
  }

  const prompt = `You are ReLoop's Expert circular Economy appraiser. Suggest listings for: "${keyword}" in category "${category}" with condition "${condition}".
Output a standard JSON object containing exactly:
- "title": a premium marketplace title (e.g., "Patagonia organic cotton jacket")
- "description": a brief, high-end premium marketing description framing its vintage or upcycled nature.
- "price": recommended second-hand resale price in USD (numeric)
- "sustainabilityScore": integer score from 80 to 99 based on age and circular benefit
- "carbonSaved": estimated savings in kg CO2 (numeric)
- "waterSaved": estimated savings in Liters of water (numeric)
- "wastePrevented": estimated general waste material diverted from landfill in kg (numeric)
- "materialAssessment": brief summary of the circular recyclable materials.`;

  if (aiClient) {
    try {
      const result = await aiClient.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              price: { type: Type.NUMBER },
              sustainabilityScore: { type: Type.INTEGER },
              carbonSaved: { type: Type.NUMBER },
              waterSaved: { type: Type.NUMBER },
              wastePrevented: { type: Type.NUMBER },
              materialAssessment: { type: Type.STRING },
            },
            required: ['title', 'description', 'price', 'sustainabilityScore', 'carbonSaved', 'waterSaved', 'wastePrevented', 'materialAssessment'],
          },
        },
      });

      const rawJson = result.text;
      if (rawJson) {
        return res.json(JSON.parse(rawJson));
      }
    } catch (err) {
      console.error('Gemini call failed, falling back gracefully to heuristic models.', err);
    }
  }

  // Heuristic Fallback
  const estimation = estimateSustainabilityScore(category || 'Electronics', condition || 'Very Good');
  let fallbackPrice = 120;
  if (keyword.toLowerCase().includes('phone')) fallbackPrice = 300;
  else if (keyword.toLowerCase().includes('jacket')) fallbackPrice = 75;
  else if (keyword.toLowerCase().includes('table')) fallbackPrice = 250;

  res.json({
    title: `${condition || 'Premium'} Upcycled ${keyword.charAt(0).toUpperCase() + keyword.slice(1)}`,
    description: `A beautifully maintained vintage ${keyword} made of highly structural components. Cleaned and prepared safely for immediate reuse to help promote zero-waste circular design patterns.`,
    price: fallbackPrice,
    sustainabilityScore: estimation.score,
    carbonSaved: estimation.carbon,
    waterSaved: estimation.water,
    wastePrevented: estimation.waste,
    materialAssessment: `Primarily sustainable elements, designed to minimize ongoing structural footprint. 100% recyclable components fitted to durable standards.`
  });
});

// Get user profile and achievements
app.get('/api/user/stats', (req, res) => {
  res.json(userStats);
});

// Get real-time sustainability challenges list
app.get('/api/user/challenges', (req, res) => {
  res.json(baseChallenges);
});

// Chat Messages endpoints
app.get('/api/chats', (req, res) => {
  res.json(chats);
});

app.post('/api/chats/send', (req, res) => {
  const { recipientId, text, listingTitle, listingId } = req.body;
  if (!text) {
    return res.status(400).json({ error: 'Text cannot be empty.' });
  }

  const newMsg: Message = {
    id: `msg_${Date.now()}`,
    chatId: `chat_${recipientId || 'admin'}_${listingId || 'general'}`,
    senderId: 'usr_current',
    senderName: userStats.name,
    senderAvatar: userStats.avatar,
    recipientId: recipientId || 'usr_marcus',
    text,
    createdAt: new Date().toISOString(),
    listingTitle,
    listingId
  };

  chats.push(newMsg);
  res.status(201).json(newMsg);
});

// Repair tutorials and local experts locator database
app.get('/api/repair-hub', (req, res) => {
  res.json({
    experts: [
      { id: 'exp_1', name: 'Milano Leather & Wood Lab', distance: '1.2 miles away', rating: 4.9, open: true, specialties: ['Furniture', 'Bicycles', 'Leather Restoration'] },
      { id: 'exp_2', name: 'ElectroRevive Technology Repair', distance: '2.5 miles away', rating: 4.8, open: true, specialties: ['Electronics', 'Cellphones', 'Laptops'] },
      { id: 'exp_3', name: 'GreenSeams Tailoring & Stitching', distance: '3.1 miles away', rating: 4.7, open: false, specialties: ['Fashion', 'Outdoorswear', 'Eco Alterations'] }
    ],
    tutorials: [
      { title: 'How to Restore Mid-Century Veneer Wood', duration: '8 mins', views: '2.4k views', rating: '★★★★★', difficulty: 'Beginner' },
      { title: 'Re-tensioning Cantilever Brakes Safely', duration: '12 mins', views: '1.8k views', rating: '★★★★☆', difficulty: 'Intermediate' },
      { title: 'Replacing Li-Ion batteries on Compact Tech', duration: '15 mins', views: '6.2k views', rating: '★★★★★', difficulty: 'Advanced' }
    ]
  });
});

// ----------------------------------------------------
// Vite dev / build handler configs
// ----------------------------------------------------
async function startServer() {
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
    console.log(`ReLoop sustainable server running at http://localhost:${PORT}`);
  });
}

startServer();
