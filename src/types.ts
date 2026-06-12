export interface CircularPassport {
  id: string;
  ownershipHistory: {
    ownerName: string;
    date: string;
    action: string;
  }[];
  repairHistory: {
    date: string;
    description: string;
    cost: number;
    expert: string;
  }[];
  materialAssessment: string;
  lifecycleTimeline: {
    title: string;
    date: string;
    type: 'creation' | 'transfer' | 'repair' | 'verification';
    desc: string;
  }[];
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  category: 'Electronics' | 'Furniture' | 'Fashion' | 'Books' | 'Sports' | 'Appliances' | 'Home Decor' | 'Collectibles';
  condition: 'New' | 'Like New' | 'Very Good' | 'Good' | 'Fair';
  type: 'Buy' | 'Rent' | 'Swap' | 'Donate';
  image: string;
  sustainabilityScore: number;
  carbonSaved: number; // kg CO2
  waterSaved: number;  // Liters
  wastePrevented: number; // kg
  sellerId: string;
  sellerName: string;
  sellerAvatar: string;
  sellerRep: number;
  createdAt: string;
  passport: CircularPassport;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  recipientId: string;
  text: string;
  createdAt: string;
  listingTitle?: string;
  listingId?: string;
}

export interface EcoChallenge {
  id: string;
  title: string;
  description: string;
  targetValue: number;
  currentValue: number;
  unit: string;
  xpReward: number;
  completed: boolean;
  badge: string;
}

export interface UserStats {
  id: string;
  name: string;
  email: string;
  avatar: string;
  repScore: number;
  ecoRank: 'Eco Hero' | 'Waste Warrior' | 'Circular Champion' | 'Seedling';
  itemsReused: number;
  wasteDiverted: number; // kg
  carbonSaved: number; // kg CO2
  moneyEarned: number; // USD
  moneySaved: number; // USD
  xp: number;
  badges: string[];
}
