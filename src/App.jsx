import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Search, 
  MapPin, 
  Plus, 
  SlidersHorizontal, 
  Heart, 
  MessageSquare, 
  Sparkles, 
  ChevronRight, 
  Car, 
  Bike, 
  TrendingUp, 
  User, 
  Image as ImageIcon, 
  CheckCircle, 
  DollarSign, 
  Zap, 
  Navigation, 
  X, 
  Send,
  Bell, 
  Clock, 
  Phone, 
  ShieldAlert,
  Sliders,
  Award,
  Compass,
  Map,
  Upload,
  Mail,
  CreditCard,
  Check,
  ChevronLeft
} from 'lucide-react';

const formatINR = (num) => {
  if (num >= 10000000) {
    return `₹${(num / 10000000).toFixed(2)} Cr`;
  } else if (num >= 100000) {
    return `₹${(num / 100000).toFixed(2)} Lakh`;
  }
  return `₹${num.toLocaleString('en-IN')}`;
};

const INITIAL_LISTINGS = [
  {
    id: 'car-1',
    title: 'Porsche 911 Carrera S',
    type: 'car',
    category: 'Supercars',
    brand: 'Porsche',
    model: 'Carrera S 992',
    year: 2022,
    price: 9500000, // ₹95 Lakhs
    mileage: '12,500 km',
    fuel: 'Petrol',
    transmission: 'Automatic',
    location: 'Boring Road, Patna',
    mapX: 30,
    mapY: 35,
    distance: 12.1,
    images: [
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1611016186353-9af58c69a533?auto=format&fit=crop&q=80&w=800'
    ],
    featured: true,
    views: 412,
    seller: {
      name: 'Aditya Raj',
      phone: '+91 98765 43210',
      email: 'aditya.raj@gmail.com',
      rating: 4.8,
      verified: true,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150'
    },
    description: 'Immaculate condition Porsche 911 Carrera S with premium Chrono Package. Fully dealer-serviced, single owner, zero scratch. Genuine carbon-fiber inserts.'
  },
  {
    id: 'bike-1',
    title: 'Kawasaki Ninja ZX-10R',
    type: 'bike',
    category: 'Sports Bikes',
    brand: 'Kawasaki',
    model: 'Ninja ZX-10R',
    year: 2023,
    price: 1650000, // ₹16.5 Lakhs
    mileage: '4,200 km',
    fuel: 'Petrol',
    transmission: 'Manual',
    location: 'Kankarbagh, Patna',
    mapX: 70,
    mapY: 75,
    distance: 45.3,
    images: [
      'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=800'
    ],
    featured: true,
    views: 840,
    seller: {
      name: 'Rohan Sharma',
      phone: '+91 87654 32109',
      email: 'rohan.zx10@gmail.com',
      rating: 4.9,
      verified: true,
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=150'
    },
    description: 'Superb 1000cc beast. Fitted with full SC-Project exhaust system, custom tail tidy, and brand-new Pirelli Diablo Supercorsa tires. Track-ready!'
  },
  {
    id: 'car-2',
    title: 'Tesla Model 3 Dual Motor',
    type: 'car',
    category: 'Electric',
    brand: 'Tesla',
    model: 'Model 3',
    year: 2021,
    price: 4200000, // ₹42 Lakhs
    mileage: '24,000 km',
    fuel: 'Electric',
    transmission: 'Automatic',
    location: 'Bailey Road, Patna',
    mapX: 20,
    mapY: 55,
    distance: 38.2,
    images: [
      'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800'
    ],
    featured: false,
    views: 299,
    seller: {
      name: 'Anjali Verma',
      phone: '+91 99887 76655',
      email: 'anjali.v@yahoo.com',
      rating: 4.5,
      verified: false,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
    },
    description: 'Long-range AWD model with autopilot enabled. Clean interior, glass roof, zero issues, fully electric luxury driving.'
  },
  {
    id: 'bike-2',
    title: 'Royal Enfield Continental GT 650',
    type: 'bike',
    category: 'Cruisers',
    brand: 'Royal Enfield',
    model: 'Continental GT 650',
    year: 2022,
    price: 340000, // ₹3.4 Lakhs
    mileage: '8,900 km',
    fuel: 'Petrol',
    transmission: 'Manual',
    location: 'Patliputra Colony, Patna',
    mapX: 25,
    mapY: 20,
    distance: 12.8,
    images: [
      'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&q=80&w=800'
    ],
    featured: false,
    views: 188,
    seller: {
      name: 'Amit Kumar',
      phone: '+91 77665 54433',
      email: 'amit.gt650@gmail.com',
      rating: 4.7,
      verified: true,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
    },
    description: 'British Racing Green Continental GT. Equipped with AEW custom silencers for that crisp twin-cylinder rumble. Bar-end mirrors and custom single-seat.'
  }
];

const PRESET_MOCK_BUYERS = [
  { name: 'Karan Malhotra', avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=100', rating: '4.7' },
  { name: 'Neha Kapoor', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100', rating: '4.9' },
  { name: 'Siddharth Sen', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=100', rating: '4.6' }
];

export default function App() {
  const [listings, setListings] = useState(() => {
    const saved = localStorage.getItem('vehigo_listings');
    return saved ? JSON.parse(saved) : INITIAL_LISTINGS;
  });

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('vehigo_favorites');
    return saved ? JSON.parse(saved) : ['car-1', 'bike-1'];
  });

  const [locationQuery, setLocationQuery] = useState('Patna, Bihar');
  const [radiusFilter, setRadiusFilter] = useState(50); 
  const [selectedType, setSelectedType] = useState('all'); 
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState(10000000); // 1 Crore default budget cap
  const [activeTab, setActiveTab] = useState('explore'); 
  const [viewMode, setViewMode] = useState('grid'); 

  const [showNotificationsDropdown, setShowNotificationsDropdown] = useState(false);
  const [showSellModal, setShowSellModal] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [activeModalImageIndex, setActiveModalImageIndex] = useState(0);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [pendingListing, setPendingListing] = useState(null);
  const [isPaying, setIsPaying] = useState(false);
  const [paymentDone, setPaymentDone] = useState(false);
  const [showNotification, setShowNotification] = useState(null); 

  const fileInputRef = useRef(null);
  const [uploadedImages, setUploadedImages] = useState([]); // Array of base64 images

  const [sellForm, setSellForm] = useState({
    title: '',
    type: 'car',
    category: 'Supercars',
    brand: '',
    model: '',
    year: 2026,
    price: '',
    mileage: '',
    fuel: 'Petrol',
    transmission: 'Automatic',
    location: 'Boring Road, Patna',
    mapX: 45,
    mapY: 45,
    sellerName: '',
    sellerPhone: '',
    sellerEmail: '',
    premiumTier: 'basic', 
    description: '',
  });

  const presetVehicleImages = {
    car: [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=600'
    ],
    bike: [
      'https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&q=80&w=600'
    ]
  };

  const [chats, setChats] = useState(() => {
    const saved = localStorage.getItem('vehigo_chats');
    return saved ? JSON.parse(saved) : [
      {
        id: 'chat-init-1',
        vehicleId: 'car-1',
        vehicleTitle: 'Porsche 911 Carrera S',
        buyerName: 'Karan Malhotra',
        buyerAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=100',
        messages: [
          { sender: 'buyer', text: 'Hi! Is this Porsche still available for inspection at Boring Road?', time: '11:20 AM' },
          { sender: 'seller', text: 'Yes, it is! Located near Boring Road roundabout.', time: '11:22 AM' },
          { sender: 'buyer', text: 'Excellent. Is the price slightly negotiable? I can pay today.', time: '11:25 AM' }
        ]
      }
    ];
  });

  const [activeChatId, setActiveChatId] = useState('chat-init-1');
  const [currentMessageInput, setCurrentMessageInput] = useState('');
  
  const [notifications, setNotifications] = useState([
    { id: 1, text: "🎉 Welcome to Vehigo! Pin listings on the map or configure a premium listing to start receiving instant bids.", read: false },
    { id: 2, text: "🔥 Demand Alert: Sports bikes and Electric cars are getting 3x faster inquiries in Patna today.", read: false }
  ]);

  const [gpsLoading, setGpsLoading] = useState(false);

  // FIX: Corrected from localStorage.getItem to localStorage.setItem!
  useEffect(() => {
    localStorage.setItem('vehigo_listings', JSON.stringify(listings));
  }, [listings]);

  useEffect(() => {
    localStorage.setItem('vehigo_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('vehigo_chats', JSON.stringify(chats));
  }, [chats]);

  // Set the first image as default whenever a new vehicle is selected in the inspector modal
  useEffect(() => {
    setActiveModalImageIndex(0);
  }, [selectedVehicle]);

  const triggerSimulatedBuyer = (newAdTitle, newAdId, premiumTier) => {
    const delay = premiumTier === 'platinum' ? 3000 : premiumTier === 'gold' ? 6000 : 12000;
    
    setTimeout(() => {
      const buyer = PRESET_MOCK_BUYERS[Math.floor(Math.random() * PRESET_MOCK_BUYERS.length)];
      const premiumMessage = premiumTier !== 'basic' 
        ? `🔥 [PREMIUM INQUIRY] Hi, I saw your boosted ad for "${newAdTitle}". I am highly interested, can we meet near your dropped pin location? I am ready to purchase this week!`
        : `Hi, I saw your ad for ${newAdTitle}. Is it still available for a quick inspection near you?`;

      const newChat = {
        id: `chat-${Date.now()}`,
        vehicleId: newAdId,
        vehicleTitle: newAdTitle,
        buyerName: buyer.name,
        buyerAvatar: buyer.avatar,
        messages: [{ sender: 'buyer', text: premiumMessage, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]
      };

      setChats(prev => [newChat, ...prev]);
      setActiveChatId(newChat.id);
      
      triggerToast(`⚡ Fast Sell Match! ${buyer.name} sent an offer on your ${newAdTitle}!`);
      setNotifications(prev => [
        {
          id: Date.now(),
          text: `⚡ Fast Sell Match! ${buyer.name} sent an offer on your ${newAdTitle}. Check chats now!`,
          read: false
        },
        ...prev
      ]);
    }, delay);
  };

  const triggerToast = (msg) => {
    setShowNotification(msg);
    setTimeout(() => {
      setShowNotification(null);
    }, 4500);
  };

  // MULTI-IMAGE UPLOADER CONTROLLER (Max 3 Images)
  const handleImageFileChange = (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    const remainingSlots = 3 - uploadedImages.length;
    const filesToProcess = files.slice(0, remainingSlots);

    if (files.length > remainingSlots) {
      triggerToast("⚠️ Max 3 images allowed per listing.");
    }

    filesToProcess.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImages(prev => [...prev, reader.result]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleRemoveUploadedImage = (indexToRemove) => {
    setUploadedImages(prev => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const handleClearAllNotifications = () => {
    setNotifications([]);
    triggerToast("🧹 Cleared all alerts successfully.");
  };

  const handleMarkAsRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const unreadNotificationsCount = useMemo(() => {
    return notifications.filter(n => !n.read).length;
  }, [notifications]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!currentMessageInput.trim()) return;

    const updatedChats = chats.map(chat => {
      if (chat.id === activeChatId) {
        return {
          ...chat,
          messages: [
            ...chat.messages,
            {
              sender: 'seller',
              text: currentMessageInput,
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
          ]
        };
      }
      return chat;
    });

    setChats(updatedChats);
    setCurrentMessageInput('');

    setTimeout(() => {
      const replies = [
        "Let's schedule a physical check and check the vehicle RC paperwork status.",
        "Perfect. Is there any active loan hypothecation on this vehicle?",
        "Great, let's meet up at your listed location coordinate soon.",
        "Sounds good. I can proceed to buy immediately after a short test drive."
      ];
      const randomReply = replies[Math.floor(Math.random() * replies.length)];

      setChats(prev => prev.map(c => {
        if (c.id === activeChatId) {
          return {
            ...c,
            messages: [
              ...c.messages,
              {
                sender: 'buyer',
                text: randomReply,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
              }
            ]
          };
        }
        return c;
      }));
    }, 2000);
  };

  const handleDetectLocation = () => {
    setGpsLoading(true);
    setTimeout(() => {
      setLocationQuery("Patna, Bihar (GPS Active)");
      setGpsLoading(false);
      triggerToast("📍 GPS Synchronized perfectly! Active listings shown.");
    }, 1000);
  };

  const filteredListings = useMemo(() => {
    return listings.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.brand.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.model.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = selectedType === 'all' || item.type === selectedType;
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesPrice = item.price <= priceRange;
      const matchesDistance = item.distance <= radiusFilter;
      return matchesSearch && matchesType && matchesCategory && matchesPrice && matchesDistance;
    });
  }, [listings, searchQuery, selectedType, selectedCategory, priceRange, radiusFilter]);

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(fav => fav !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  const handleInitiateAdLaunch = (e) => {
    e.preventDefault();
    if (!sellForm.title || !sellForm.brand || !sellForm.model || !sellForm.price || !sellForm.sellerPhone) {
      triggerToast("⚠️ Please fill in all mandatory details including seller phone!");
      return;
    }

    // Fallback to random presets if the user uploaded absolutely nothing
    const resolvedImages = uploadedImages.length > 0 
      ? uploadedImages 
      : (sellForm.type === 'car' 
          ? [presetVehicleImages.car[Math.floor(Math.random() * presetVehicleImages.car.length)]] 
          : [presetVehicleImages.bike[Math.floor(Math.random() * presetVehicleImages.bike.length)]]);

    const listingDraft = {
      id: `user-ad-${Date.now()}`,
      title: sellForm.title,
      type: sellForm.type,
      category: sellForm.category,
      brand: sellForm.brand,
      model: sellForm.model,
      year: sellForm.year,
      price: parseFloat(sellForm.price),
      mileage: sellForm.mileage ? `${sellForm.mileage} km` : '0 km',
      fuel: sellForm.fuel,
      transmission: sellForm.transmission,
      location: sellForm.location || 'Boring Road, Patna',
      mapX: sellForm.mapX,
      mapY: sellForm.mapY,
      distance: parseFloat((Math.random() * 4 + 0.5).toFixed(1)),
      images: resolvedImages, // Array of images
      featured: sellForm.premiumTier !== 'basic',
      views: 1,
      seller: {
        name: sellForm.sellerName || 'You (Verified Merchant)',
        phone: sellForm.sellerPhone,
        email: sellForm.sellerEmail || 'merchant@vehigo.com',
        rating: 5.0,
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'
      },
      description: sellForm.description || 'Pristine, well-serviced pre-owned vehicle listed on Vehigo.'
    };

    if (sellForm.premiumTier !== 'basic') {
      setPendingListing(listingDraft);
      setShowPaymentModal(true);
    } else {
      publishListingDirect(listingDraft);
    }
  };

  const publishListingDirect = (finalListing) => {
    setListings([finalListing, ...listings]);
    setShowSellModal(false);
    setActiveTab('explore');
    setUploadedImages([]);
    triggerToast(`🎉 Ad published! Your listing for ${finalListing.title} is now active.`);
    triggerSimulatedBuyer(finalListing.title, finalListing.id, 'basic');
  };

  const handleMockPaymentProcess = (e) => {
    e.preventDefault();
    setIsPaying(true);

    setTimeout(() => {
      setIsPaying(false);
      setPaymentDone(true);
      
      setTimeout(() => {
        const finalListing = { ...pendingListing, featured: true };
        setListings([finalListing, ...listings]);
        
        setShowPaymentModal(false);
        setPaymentDone(false);
        setPendingListing(null);
        setShowSellModal(false);
        setActiveTab('explore');
        setUploadedImages([]);

        triggerToast(`🔥 Sponsored listing active! Payment successfully completed.`);
        triggerSimulatedBuyer(finalListing.title, finalListing.id, sellForm.premiumTier);
      }, 1500);
    }, 2500);
  };

  const landmarks = [
    { name: 'Patliputra Sector', x: 25, y: 20 },
    { name: 'Boring Road Center', x: 30, y: 35 },
    { name: 'Fraser Road Square', x: 55, y: 50 },
    { name: 'Bailey Road High Street', x: 20, y: 55 },
    { name: 'Kankarbagh Plaza', x: 70, y: 75 },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white relative">
      
      {/* Toast Notification Box */}
      {showNotification && (
        <div className="fixed bottom-6 right-6 z-50 max-w-sm bg-gradient-to-r from-slate-900 to-indigo-950 border-2 border-indigo-500/60 p-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-slide-up">
          <div className="h-9 w-9 bg-indigo-600 rounded-xl flex items-center justify-center text-white flex-shrink-0 animate-pulse">
            <Zap size={18} />
          </div>
          <div>
            <p className="text-xs font-bold text-white leading-snug">{showNotification}</p>
          </div>
        </div>
      )}

      {/* Dynamic Header Banner */}
      <div className="bg-gradient-to-r from-indigo-700 via-violet-800 to-orange-600 text-white text-xs py-2 px-4 flex items-center justify-between shadow-inner">
        <div className="flex items-center gap-2">
          <span className="bg-white/20 text-white font-bold px-2 py-0.5 rounded-full text-[10px] animate-pulse">LIVE BOOST</span>
          <p className="font-medium">Get 3x fast inquiries with Vehigo’s instant Gold Listing spot.</p>
        </div>
        <div className="hidden sm:flex items-center gap-4 text-white/90">
          <span className="flex items-center gap-1"><CheckCircle size={12}/> Verified RC Transfers</span>
          <span className="flex items-center gap-1"><ShieldAlert size={12}/> Safe Payments Enabled</span>
        </div>
      </div>

      {/* Main Navigation */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-slate-950/90 border-b border-slate-800/80 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => { setActiveTab('explore'); setSelectedCategory('All'); }}>
            <div className="h-11 w-11 rounded-xl bg-gradient-to-tr from-indigo-500 via-indigo-600 to-orange-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 transform hover:scale-105 transition-all">
              <Zap className="h-6 w-6 text-white fill-white/10" />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-white via-slate-100 to-orange-400 bg-clip-text text-transparent">
                VEHIGO
              </span>
              <p className="text-[10px] text-indigo-400 font-bold tracking-widest uppercase">Fast Marketplace</p>
            </div>
          </div>

          {/* Location Bar with dynamic detection */}
          <div className="hidden md:flex items-center gap-2 bg-slate-900 border border-slate-800 px-4 py-2.5 rounded-xl text-slate-300 hover:border-slate-700 transition">
            <MapPin className="text-orange-500 h-5 w-5 animate-bounce" />
            <div className="text-left">
              <p className="text-[9px] text-slate-500 uppercase font-bold">Active Region</p>
              <input 
                type="text" 
                value={locationQuery}
                onChange={(e) => setLocationQuery(e.target.value)}
                className="bg-transparent text-sm font-semibold text-white focus:outline-none w-44"
              />
            </div>
            <button 
              onClick={handleDetectLocation}
              disabled={gpsLoading}
              title="Detect my current location"
              className="p-1 hover:bg-slate-800 rounded-lg text-indigo-400 transition"
            >
              <Navigation className={`h-4 w-4 ${gpsLoading ? 'animate-spin text-orange-400' : ''}`} />
            </button>
          </div>

          {/* Main Global Search */}
          <div className="hidden lg:flex flex-1 max-w-md relative">
            <input 
              type="text"
              placeholder="Search pristine cars, sports bikes, electric models..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900/95 border border-slate-800 rounded-xl py-2.5 pl-11 pr-4 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 transition-all focus:ring-1 focus:ring-indigo-500"
            />
            <Search className="absolute left-3.5 top-3 text-slate-400 h-4 w-4" />
          </div>

          {/* User controls & action buttons */}
          <div className="flex items-center gap-3">
            
            {/* Nav tabs for desktop */}
            <nav className="hidden sm:flex items-center gap-1 mr-2 text-sm font-medium">
              <button 
                onClick={() => setActiveTab('explore')} 
                className={`px-3 py-2 rounded-lg transition-all ${activeTab === 'explore' ? 'bg-indigo-600/10 text-indigo-400' : 'text-slate-400 hover:text-white'}`}
              >
                Browse Hub
              </button>
              <button 
                onClick={() => setActiveTab('chats')} 
                className={`relative px-3 py-2 rounded-lg transition-all ${activeTab === 'chats' ? 'bg-indigo-600/10 text-indigo-400' : 'text-slate-400 hover:text-white'}`}
              >
                Chats
                {chats.length > 0 && (
                  <span className="absolute top-1 right-1 h-2 w-2 bg-orange-500 rounded-full animate-ping" />
                )}
              </button>
            </nav>

            {/* Notifications Button with State Click Trigger */}
            <div className="relative">
              <button 
                onClick={() => setShowNotificationsDropdown(!showNotificationsDropdown)}
                className="p-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-slate-300 relative"
              >
                <Bell className="h-5 w-5" />
                {unreadNotificationsCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 bg-orange-500 text-[10px] font-black text-white rounded-full flex items-center justify-center animate-pulse">
                    {unreadNotificationsCount}
                  </span>
                )}
              </button>
              
              {/* Dropdown popup with functional operations */}
              {showNotificationsDropdown && (
                <div className="absolute right-0 mt-2 w-80 bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-2xl z-50 animate-slide-up">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Marketplace Alerts
                    </h3>
                    {notifications.length > 0 && (
                      <button 
                        onClick={handleClearAllNotifications}
                        className="text-[10px] text-indigo-400 hover:text-indigo-300 font-bold"
                      >
                        Clear All
                      </button>
                    )}
                  </div>
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <p className="text-xs text-slate-500 text-center py-4">No active notifications</p>
                    ) : (
                      notifications.map(n => (
                        <div 
                          key={n.id} 
                          className={`p-2.5 border rounded-xl text-xs space-y-1 transition ${
                            n.read 
                              ? 'bg-slate-950/40 border-slate-800/50 opacity-65' 
                              : 'bg-slate-950 border-slate-800 border-l-2 border-l-indigo-500'
                          }`}
                        >
                          <p className={`text-slate-200 leading-relaxed ${n.read ? 'font-normal' : 'font-semibold'}`}>
                            {n.text}
                          </p>
                          <div className="flex items-center justify-between text-[10px] text-slate-500 mt-1">
                            <span className="flex items-center gap-1"><Clock size={10} /> Just now</span>
                            {!n.read && (
                              <button 
                                onClick={() => handleMarkAsRead(n.id)}
                                className="text-indigo-400 hover:underline font-bold"
                              >
                                Mark read
                              </button>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Premium Sell Call-to-Action */}
            <button 
              onClick={() => {
                setUploadedImages([]);
                setShowSellModal(true);
              }}
              className="bg-gradient-to-r from-orange-500 to-indigo-600 hover:from-orange-600 hover:to-indigo-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-indigo-600/20 flex items-center gap-2 transform active:scale-95 transition-all"
            >
              <Plus className="h-4 w-4" />
              <span>SELL AD</span>
            </button>

          </div>
        </div>
      </header>

      {/* Search Bar for Mobile View */}
      <div className="block lg:hidden px-4 py-3 bg-slate-900/60 border-b border-slate-800">
        <div className="relative">
          <input 
            type="text"
            placeholder="Search cars, bikes, electric scooters..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pl-11 pr-4 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 transition-all"
          />
          <Search className="absolute left-3.5 top-3.5 text-slate-400 h-4 w-4" />
        </div>
      </div>

      {activeTab === 'explore' && (
        <section className="relative overflow-hidden pt-12 pb-14 px-4 sm:px-6 lg:px-8 border-b border-slate-900 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/30 via-slate-950 to-slate-950">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none overflow-hidden">
            <div className="absolute top-[-10%] left-[5%] w-[350px] h-[350px] bg-indigo-500/10 rounded-full blur-[120px]" />
            <div className="absolute bottom-[20%] right-[5%] w-[250px] h-[250px] bg-orange-500/5 rounded-full blur-[100px]" />
          </div>

          <div className="max-w-7xl mx-auto relative z-10 text-center space-y-6">
            <div className="inline-flex items-center gap-2 bg-indigo-900/40 border border-indigo-500/30 px-3.5 py-1.5 rounded-full text-indigo-300 text-xs font-semibold animate-pulse">
              <Sparkles className="h-3.5 w-3.5 text-orange-400" />
              <span>India’s Fastest Digital Automobile Marketplace</span>
            </div>
            
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight max-w-4xl mx-auto leading-none text-white">
              Buy, Sell & Bid on Prime <br className="hidden md:block"/>
              <span className="bg-gradient-to-r from-indigo-400 via-orange-400 to-amber-300 bg-clip-text text-transparent">
                Cars & Bikes Near You
              </span>
            </h1>

            <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
              Real-time bids, location-aware tracking, and instant mock buyer match guarantees. Upload your ad, drop your pin, and watch live offers land.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
              <button 
                onClick={() => { setSelectedType('all'); setSelectedCategory('All'); }}
                className={`px-5 py-3 rounded-2xl font-bold text-sm transition-all flex items-center gap-2 ${selectedType === 'all' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'bg-slate-900 text-slate-300 hover:bg-slate-800'}`}
              >
                ⚡ All Wheels
              </button>
              <button 
                onClick={() => { setSelectedType('car'); setSelectedCategory('All'); }}
                className={`px-5 py-3 rounded-2xl font-bold text-sm transition-all flex items-center gap-2 ${selectedType === 'car' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'bg-slate-900 text-slate-300 hover:bg-slate-800'}`}
              >
                <Car className="h-4 w-4" />
                <span>4-Wheelers (Cars)</span>
              </button>
              <button 
                onClick={() => { setSelectedType('bike'); setSelectedCategory('All'); }}
                className={`px-5 py-3 rounded-2xl font-bold text-sm transition-all flex items-center gap-2 ${selectedType === 'bike' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'bg-slate-900 text-slate-300 hover:bg-slate-800'}`}
              >
                <Bike className="h-4 w-4" />
                <span>2-Wheelers (Bikes)</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Main Container */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        
        {/* Render Tab 1: Marketplace Explore */}
        {activeTab === 'explore' && (
          <div className="space-y-8">
            
            {/* Horizontal Scrollable Categories Pills */}
            <div className="space-y-3">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                <Sliders className="h-4 w-4 text-indigo-500" />
                <span>Popular Segments</span>
              </h3>
              <div className="flex items-center gap-2.5 overflow-x-auto pb-3 scrollbar-thin scrollbar-thumb-slate-800">
                {['All', 'Supercars', 'Sedans', 'Electric', 'Sports Bikes', 'Cruisers', 'Electric Scooters'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                      selectedCategory === cat 
                        ? 'bg-indigo-500 text-white border-indigo-400 shadow-md' 
                        : 'bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Split layout: Sidebar and Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              
              {/* Left Column: Smart Filters Sidebar */}
              <div className="space-y-6 lg:col-span-1 bg-slate-900/60 border border-slate-800 p-6 rounded-3xl h-fit">
                
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <h4 className="font-extrabold text-base text-white flex items-center gap-2">
                    <SlidersHorizontal size={18} className="text-orange-500" />
                    <span>Fine Tuning</span>
                  </h4>
                  <button 
                    onClick={() => {
                      setPriceRange(10000000); 
                      setRadiusFilter(100); 
                      setSearchQuery('');
                      setSelectedCategory('All');
                      setSelectedType('all');
                    }}
                    className="text-xs text-indigo-400 hover:underline"
                  >
                    Reset
                  </button>
                </div>

                {/* Proximity Radius Slider (100km Range) */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-400 uppercase">Proximity Radius</label>
                    <span className="text-xs font-black text-orange-400">{radiusFilter} km</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="100" 
                    value={radiusFilter} 
                    onChange={(e) => setRadiusFilter(parseInt(e.target.value))}
                    className="w-full accent-indigo-500 cursor-pointer"
                  />
                  <p className="text-[10px] text-slate-500 font-mono">Filtering options around {locationQuery}</p>
                </div>

                {/* Price Range Slider in Rupee Crore Cap */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-400 uppercase">Budget Cap</label>
                    <span className="text-xs font-black text-green-400">{formatINR(priceRange)}</span>
                  </div>
                  <input 
                    type="range" 
                    min="50000" 
                    max="10000000" 
                    step="50000"
                    value={priceRange} 
                    onChange={(e) => setPriceRange(parseInt(e.target.value))}
                    className="w-full accent-indigo-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>₹50k</span>
                    <span>₹1 Cr Max</span>
                  </div>
                </div>

                {/* Premium Safety segment */}
                <div className="p-4 bg-slate-950/60 border border-slate-800 rounded-2xl space-y-2.5">
                  <div className="flex items-center gap-2 text-indigo-400">
                    <ShieldAlert size={16} />
                    <span className="text-xs font-bold uppercase tracking-wider">Vehigo Shield</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Inspect physical documents & RC status before sending any booking tokens. Use the <strong className="text-white">Live Map Pin</strong> to pinpoint sellers.
                  </p>
                </div>

              </div>

              <div className="lg:col-span-3 space-y-6">
                
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h2 className="text-2xl font-black tracking-tight text-white flex items-center gap-2">
                      <span>Available Listings</span>
                      <span className="bg-slate-800 text-slate-300 text-xs px-2.5 py-0.5 rounded-full font-bold">
                        {filteredListings.length}
                      </span>
                    </h2>
                    <p className="text-xs text-slate-400">Pinpoint vehicle locations on real grid maps</p>
                  </div>

                  {/* Toggle Mode: Grid View vs. Map Discovery */}
                  <div className="flex bg-slate-900 border border-slate-800 rounded-xl p-1">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${viewMode === 'grid' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
                    >
                      Grid
                    </button>
                    <button
                      onClick={() => setViewMode('map')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${viewMode === 'map' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
                    >
                      <Map size={13} />
                      <span>Live Map</span>
                    </button>
                  </div>
                </div>

                {/* VIEW 1: INTERACTIVE MAP PINNING SYSTEM */}
                {viewMode === 'map' ? (
                  <div className="space-y-4 animate-fade-in">
                    <div className="bg-slate-950 border-2 border-indigo-500/30 rounded-3xl p-4 relative overflow-hidden h-[450px]">
                      
                      {/* Grid Map Background */}
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:30px_30px] opacity-40" />
                      
                      {/* Stylized Local Landmarks */}
                      {landmarks.map((landmark, idx) => (
                        <div 
                          key={idx} 
                          className="absolute text-[10px] font-bold text-slate-500 pointer-events-none select-none flex items-center gap-1"
                          style={{ left: `${landmark.x}%`, top: `${landmark.y}%` }}
                        >
                          <Compass size={10} className="text-slate-600" />
                          <span>{landmark.name}</span>
                        </div>
                      ))}

                      {/* Dynamic Vehicle Listing Pins */}
                      {filteredListings.map((vehicle) => {
                        const mainImg = vehicle.images && vehicle.images.length > 0 ? vehicle.images[0] : (vehicle.image || '');
                        return (
                          <div
                            key={vehicle.id}
                            className="absolute group z-10"
                            style={{ left: `${vehicle.mapX}%`, top: `${vehicle.mapY}%` }}
                          >
                            {/* Map Pin Marker */}
                            <button
                              onClick={() => setSelectedVehicle(vehicle)}
                              className={`p-2 rounded-full transition-all flex items-center justify-center shadow-lg relative transform hover:scale-125 ${
                                vehicle.featured 
                                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white animate-bounce' 
                                  : 'bg-indigo-600 text-white'
                              }`}
                            >
                              {vehicle.type === 'car' ? <Car size={14} /> : <Bike size={14} />}
                              
                              {/* Proximity Indicator Pulse */}
                              <span className="absolute -inset-1 rounded-full bg-indigo-500/20 animate-ping pointer-events-none" />
                            </button>

                            {/* Hover Tooltip card */}
                            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-slate-900 border border-slate-700 p-2.5 rounded-xl shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none w-44 z-30 space-y-1.5">
                              {mainImg && <img src={mainImg} alt={vehicle.title} className="h-20 w-full object-cover rounded-lg" />}
                              <div>
                                <p className="text-[10px] font-bold text-indigo-400 truncate">{vehicle.title}</p>
                                <p className="text-xs font-black text-white">{formatINR(vehicle.price)}</p>
                              </div>
                            </div>
                          </div>
                        );
                      })}

                      {/* Map Hub Legend */}
                      <div className="absolute bottom-4 left-4 bg-slate-900/90 backdrop-blur-md border border-slate-800 p-3 rounded-2xl text-[10px] space-y-1.5 z-20">
                        <p className="font-bold text-slate-400">Interactive Map Legend</p>
                        <div className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-orange-500" />
                          <span className="text-slate-300">Spotlight Premium (Boosted)</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-indigo-500" />
                          <span className="text-slate-300">Standard Listing</span>
                        </div>
                        <p className="text-slate-500 italic">Click on any pin marker to inspect the details.</p>
                      </div>

                    </div>
                  </div>
                ) : (
                  /* VIEW 2: STANDARD DISCOVERY GRID */
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
                    {filteredListings.map((vehicle) => {
                      const mainImg = vehicle.images && vehicle.images.length > 0 ? vehicle.images[0] : (vehicle.image || '');
                      return (
                        <div 
                          key={vehicle.id}
                          className="group bg-slate-900/80 border border-slate-800/80 rounded-3xl overflow-hidden hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 flex flex-col justify-between"
                        >
                          {/* Image Header with Tags */}
                          <div className="relative h-56 w-full overflow-hidden bg-slate-950">
                            {mainImg && (
                              <img 
                                src={mainImg} 
                                alt={vehicle.title} 
                                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                              />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

                            {/* Float Tags */}
                            <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                              {vehicle.featured && (
                                <span className="bg-gradient-to-r from-orange-500 to-amber-500 text-white text-[10px] font-black tracking-widest uppercase px-3 py-1 rounded-lg flex items-center gap-1 shadow-md">
                                  <Sparkles size={10} className="fill-white" />
                                  <span>SPOTLIGHT GOLD</span>
                                </span>
                              )}
                              <span className="bg-slate-950/80 backdrop-blur-md text-indigo-300 text-[10px] font-black tracking-widest uppercase px-2.5 py-1 rounded-lg w-fit">
                                {vehicle.year}
                              </span>
                            </div>

                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleFavorite(vehicle.id);
                              }}
                              className="absolute top-4 right-4 p-2 bg-slate-950/70 backdrop-blur-md rounded-xl text-slate-300 hover:text-rose-500 hover:scale-105 transition-all"
                            >
                              <Heart size={16} className={favorites.includes(vehicle.id) ? "fill-rose-500 text-rose-500" : ""} />
                            </button>

                            {/* Price Tag Overlay */}
                            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                              <div>
                                <p className="text-xs text-indigo-300 font-bold uppercase tracking-widest">{vehicle.brand}</p>
                                <h3 className="font-black text-lg text-white group-hover:text-indigo-400 transition">{vehicle.title}</h3>
                              </div>
                              <div className="bg-indigo-600 px-3.5 py-1.5 rounded-xl font-black text-xs text-white shadow-lg">
                                {formatINR(vehicle.price)}
                              </div>
                            </div>
                          </div>

                          {/* Specs Strip */}
                          <div className="p-5 space-y-4">
                            <div className="grid grid-cols-3 gap-2 bg-slate-950/40 p-2.5 rounded-2xl border border-slate-800/60 text-center">
                              <div>
                                <p className="text-[9px] text-slate-500 font-extrabold uppercase">Mileage</p>
                                <p className="text-xs font-semibold text-slate-200 mt-0.5">{vehicle.mileage}</p>
                              </div>
                              <div>
                                <p className="text-[9px] text-slate-500 font-extrabold uppercase">Fuel</p>
                                <p className="text-xs font-semibold text-slate-200 mt-0.5">{vehicle.fuel}</p>
                              </div>
                              <div>
                                <p className="text-[9px] text-slate-500 font-extrabold uppercase">Gearbox</p>
                                <p className="text-xs font-semibold text-slate-200 mt-0.5 truncate">{vehicle.transmission}</p>
                              </div>
                            </div>

                            {/* Location & Seller Info */}
                            <div className="flex items-center justify-between text-xs text-slate-400">
                              <span className="flex items-center gap-1.5 text-slate-300 font-medium truncate max-w-[160px]">
                                <MapPin size={13} className="text-orange-400 flex-shrink-0" />
                                <span className="truncate">{vehicle.location}</span>
                              </span>
                              <span className="bg-indigo-950 text-indigo-300 text-[10px] px-2 py-0.5 rounded-full font-bold">
                                {vehicle.distance} km away
                              </span>
                            </div>

                            {/* Action Button Strip */}
                            <div className="flex items-center gap-2 pt-2 border-t border-slate-800/80">
                              <div className="flex items-center gap-2 flex-grow">
                                <img 
                                  src={vehicle.seller.avatar} 
                                  alt={vehicle.seller.name} 
                                  className="h-8 w-8 rounded-full object-cover border border-slate-700"
                                />
                                <div className="text-left">
                                  <p className="text-[10px] text-slate-500 leading-none">Seller</p>
                                  <p className="text-xs font-semibold text-slate-200 leading-tight flex items-center gap-1">
                                    {vehicle.seller.name}
                                  </p>
                                </div>
                              </div>

                              <button 
                                onClick={() => setSelectedVehicle(vehicle)}
                                className="bg-slate-800 hover:bg-indigo-600 text-slate-200 hover:text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1"
                              >
                                <span>View Details</span>
                                <ChevronRight size={13} />
                              </button>
                            </div>

                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

              </div>

            </div>

          </div>
        )}

        {/* Tab 2: Live Chat Center */}
        {activeTab === 'chats' && (
          <div className="max-w-5xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-3 h-[600px] animate-fade-in">
            
            {/* Sidebar chat list */}
            <div className="md:col-span-1 border-r border-slate-800 flex flex-col bg-slate-950/40">
              <div className="p-4 border-b border-slate-800">
                <h3 className="font-extrabold text-lg text-white">Live Inquiries</h3>
                <p className="text-xs text-slate-500">Fast sell correspondence matches</p>
              </div>

              <div className="flex-grow overflow-y-auto p-2 space-y-1">
                {chats.map(chat => {
                  const lastMsg = chat.messages[chat.messages.length - 1];
                  return (
                    <button
                      key={chat.id}
                      onClick={() => setActiveChatId(chat.id)}
                      className={`w-full p-3.5 rounded-2xl flex items-start gap-3 transition-all text-left border ${
                        activeChatId === chat.id 
                          ? 'bg-indigo-600/15 border-indigo-500/50 text-white' 
                          : 'border-transparent hover:bg-slate-900 text-slate-400'
                      }`}
                    >
                      <img src={chat.buyerAvatar} alt={chat.buyerName} className="h-10 w-10 rounded-full object-cover" />
                      <div className="flex-grow min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-xs text-slate-200">{chat.buyerName}</h4>
                          <span className="text-[9px] text-slate-500">{lastMsg?.time || ''}</span>
                        </div>
                        <p className="text-[11px] text-indigo-400 font-semibold truncate mt-0.5">{chat.vehicleTitle}</p>
                        <p className="text-xs text-slate-400 truncate mt-1">{lastMsg?.text || ''}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Main Chat Display Window */}
            <div className="md:col-span-2 flex flex-col justify-between bg-slate-900">
              {(() => {
                const currentChat = chats.find(c => c.id === activeChatId);
                if (!currentChat) {
                  return (
                    <div className="flex flex-col items-center justify-center h-full text-slate-500 p-8 space-y-3">
                      <MessageSquare size={48} />
                      <p className="font-bold">Select an inquiry to start messaging</p>
                      <p className="text-xs text-center">List a car/bike with "Spotlight Gold" to trigger rapid customer matching inquiries.</p>
                    </div>
                  );
                }

                return (
                  <>
                    {/* Chat Header */}
                    <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
                      <div className="flex items-center gap-3">
                        <img src={currentChat.buyerAvatar} alt={currentChat.buyerName} className="h-10 w-10 rounded-full object-cover" />
                        <div>
                          <h4 className="font-bold text-sm text-white">{currentChat.buyerName}</h4>
                          <span className="text-xs text-green-400 flex items-center gap-1 font-medium">
                            <span className="h-1.5 w-1.5 bg-green-500 rounded-full animate-pulse" />
                            Negotiation Match Active
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] text-slate-500 font-bold uppercase">Inquired For</p>
                        <span className="text-xs text-indigo-400 font-extrabold">{currentChat.vehicleTitle}</span>
                      </div>
                    </div>

                    {/* Messages Body */}
                    <div className="flex-grow p-4 overflow-y-auto space-y-4 bg-slate-900/40">
                      {currentChat.messages.map((m, i) => (
                        <div key={i} className={`flex ${m.sender === 'seller' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-[75%] p-3.5 rounded-2xl text-xs leading-relaxed space-y-1 ${
                            m.sender === 'seller' 
                              ? 'bg-indigo-600 text-white rounded-tr-none' 
                              : 'bg-slate-800 text-slate-200 rounded-tl-none'
                          }`}>
                            <p>{m.text}</p>
                            <span className={`block text-[9px] text-right ${m.sender === 'seller' ? 'text-indigo-200' : 'text-slate-500'}`}>
                              {m.time}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Chat Input Footer */}
                    <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-800 bg-slate-950/60 flex items-center gap-2">
                      <input 
                        type="text" 
                        value={currentMessageInput}
                        onChange={(e) => setCurrentMessageInput(e.target.value)}
                        placeholder="Offer pricing terms, vehicle inspection address..."
                        className="flex-grow bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                      />
                      <button 
                        type="submit"
                        className="p-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition"
                      >
                        <Send size={16} />
                      </button>
                    </form>
                  </>
                );
              })()}
            </div>

          </div>
        )}

      </main>

      {/* DETAIL DRAWER / MODAL INSPECTOR WITH SLIDABLE THUMBNAIL GALLERY */}
      {selectedVehicle && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative">
            
            {/* Close Button */}
            <button 
              onClick={() => setSelectedVehicle(null)}
              className="absolute top-4 right-4 z-20 p-2 bg-slate-950/60 backdrop-blur-md text-slate-400 hover:text-white rounded-xl transition"
            >
              <X size={18} />
            </button>

            {/* Banner Cover with Multi-Image Navigation */}
            {(() => {
              const itemImages = selectedVehicle.images && selectedVehicle.images.length > 0 
                ? selectedVehicle.images 
                : [selectedVehicle.image];
              const activeImg = itemImages[activeModalImageIndex] || selectedVehicle.image;

              return (
                <div className="relative h-72 bg-slate-950 flex flex-col justify-end">
                  <img src={activeImg} alt={selectedVehicle.title} className="absolute inset-0 w-full h-full object-cover transition-all duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/10 to-transparent" />
                  
                  {/* Gallery Arrows if multiple photos */}
                  {itemImages.length > 1 && (
                    <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none z-10">
                      <button 
                        onClick={() => setActiveModalImageIndex(prev => (prev === 0 ? itemImages.length - 1 : prev - 1))}
                        className="p-2 bg-slate-900/80 hover:bg-indigo-600 text-white rounded-full pointer-events-auto transition"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <button 
                        onClick={() => setActiveModalImageIndex(prev => (prev === itemImages.length - 1 ? 0 : prev + 1))}
                        className="p-2 bg-slate-900/80 hover:bg-indigo-600 text-white rounded-full pointer-events-auto transition"
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  )}

                  <div className="relative p-6 z-10">
                    <span className="bg-indigo-500 text-white text-[10px] font-black tracking-widest uppercase px-2.5 py-1 rounded-md">
                      {selectedVehicle.category}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black text-white mt-1.5 leading-tight">{selectedVehicle.title}</h2>
                    <p className="text-sm text-slate-300 font-semibold">{selectedVehicle.brand} • {selectedVehicle.model}</p>
                  </div>
                </div>
              );
            })()}

            {/* Content info grid */}
            <div className="p-6 space-y-6">

              {/* Thumbnails Strip Selector */}
              {(() => {
                const itemImages = selectedVehicle.images && selectedVehicle.images.length > 0 
                  ? selectedVehicle.images 
                  : [selectedVehicle.image];

                if (itemImages.length <= 1) return null;

                return (
                  <div className="space-y-2">
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Multi-Angle Inspection Gallery ({itemImages.length} Photos)</p>
                    <div className="flex gap-2 overflow-x-auto pb-1">
                      {itemImages.map((img, index) => (
                        <button
                          key={index}
                          onClick={() => setActiveModalImageIndex(index)}
                          className={`h-14 w-20 rounded-xl overflow-hidden flex-shrink-0 border-2 transition ${
                            activeModalImageIndex === index ? 'border-indigo-500 scale-95' : 'border-slate-800 hover:border-slate-600'
                          }`}
                        >
                          <img src={img} alt="Thumbnail preview" className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })()}
              
              {/* Pricing Details */}
              <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-950/40 border border-slate-800/80 p-4 rounded-2xl">
                <div>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Verified Valuation</p>
                  <p className="text-2xl font-black text-green-400">{formatINR(selectedVehicle.price)}</p>
                </div>
                <div className="flex gap-2">
                  <span className="px-3 py-1.5 bg-slate-900 text-xs font-bold text-slate-300 rounded-lg">
                    {selectedVehicle.year} Model
                  </span>
                  <span className="px-3 py-1.5 bg-slate-900 text-xs font-bold text-slate-300 rounded-lg">
                    {selectedVehicle.fuel}
                  </span>
                </div>
              </div>

              {/* Grid Specifications */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-slate-950/20 p-3 rounded-xl border border-slate-800/60">
                  <span className="text-[10px] text-slate-500 block">KILOMETERS</span>
                  <span className="text-sm font-bold text-slate-200">{selectedVehicle.mileage}</span>
                </div>
                <div className="bg-slate-950/20 p-3 rounded-xl border border-slate-800/60">
                  <span className="text-[10px] text-slate-500 block">GEARBOX TYPE</span>
                  <span className="text-sm font-bold text-slate-200">{selectedVehicle.transmission}</span>
                </div>
                <div className="bg-slate-950/20 p-3 rounded-xl border border-slate-800/60">
                  <span className="text-[10px] text-slate-500 block">PROXIMITY</span>
                  <span className="text-sm font-bold text-slate-200">{selectedVehicle.distance} km</span>
                </div>
                <div className="bg-slate-950/20 p-3 rounded-xl border border-slate-800/60">
                  <span className="text-[10px] text-slate-500 block">COORDINATES</span>
                  <span className="text-xs font-bold text-indigo-400">X: {selectedVehicle.mapX} / Y: {selectedVehicle.mapY}</span>
                </div>
              </div>

              {/* Physical Map Location Snippet */}
              <div className="space-y-2">
                <h4 className="text-xs font-black uppercase text-slate-400 tracking-widest flex items-center gap-1.5">
                  <Map size={13} className="text-orange-400" />
                  <span>Physical Pinpoint Location</span>
                </h4>
                <div className="bg-slate-950/60 border border-slate-800/80 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-white font-bold">{selectedVehicle.location}</p>
                    <p className="text-[11px] text-slate-500">Coordinate index mapped dynamically near city sector</p>
                  </div>
                  <button 
                    onClick={() => {
                      setViewMode('map');
                      setSelectedVehicle(null);
                      triggerToast(`📍 Showing map position of ${selectedVehicle.title}`);
                    }}
                    className="bg-indigo-600/15 hover:bg-indigo-600/30 text-indigo-300 text-xs px-3.5 py-2 rounded-xl border border-indigo-500/30 transition-all font-semibold"
                  >
                    View on Map Hub
                  </button>
                </div>
              </div>

              {/* Contact Details Panel */}
              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase text-slate-400 tracking-widest">Verified Seller Contact Dossier</h4>
                <div className="bg-slate-950/40 p-5 rounded-2xl border border-slate-800/80 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img src={selectedVehicle.seller.avatar} alt={selectedVehicle.seller.name} className="h-12 w-12 rounded-full object-cover border border-slate-700" />
                      <div>
                        <p className="text-sm font-bold text-white flex items-center gap-1">
                          {selectedVehicle.seller.name}
                          {selectedVehicle.seller.verified && <CheckCircle size={12} className="text-indigo-400 fill-indigo-400/10" />}
                        </p>
                        <p className="text-xs text-amber-400 font-medium">★ {selectedVehicle.seller.rating || '4.5'} Rating</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div className="flex items-center gap-2.5 text-xs text-slate-300 bg-slate-900/60 p-3 rounded-xl border border-slate-800/50">
                      <Phone size={14} className="text-indigo-400" />
                      <span>{selectedVehicle.seller.phone}</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs text-slate-300 bg-slate-900/60 p-3 rounded-xl border border-slate-800/50">
                      <Mail size={14} className="text-indigo-400" />
                      <span className="truncate">{selectedVehicle.seller.email || 'seller@vehigo.com'}</span>
                    </div>
                  </div>

                  <div className="flex gap-2.5 pt-2">
                    <button 
                      onClick={() => triggerToast(`📞 Calling seller at ${selectedVehicle.seller.phone}...`)}
                      className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2"
                    >
                      <Phone size={13} />
                      <span>Call Now</span>
                    </button>
                    <button 
                      onClick={() => {
                        const simulatedChatId = `chat-seller-${selectedVehicle.id}`;
                        const existingChat = chats.find(c => c.id === simulatedChatId);
                        
                        if (!existingChat) {
                          const newChat = {
                            id: simulatedChatId,
                            vehicleId: selectedVehicle.id,
                            vehicleTitle: selectedVehicle.title,
                            buyerName: selectedVehicle.seller.name,
                            buyerAvatar: selectedVehicle.seller.avatar,
                            messages: [
                              { sender: 'buyer', text: `Hi ${selectedVehicle.seller.name}, I am interested in inspecting your ${selectedVehicle.title} located at ${selectedVehicle.location}.`, time: 'Just now' }
                            ]
                          };
                          setChats([newChat, ...chats]);
                          setActiveChatId(newChat.id);
                        } else {
                          setActiveChatId(simulatedChatId);
                        }
                        setSelectedVehicle(null);
                        setActiveTab('chats');
                      }}
                      className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2"
                    >
                      <MessageSquare size={13} />
                      <span>Message Seller</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Description Details */}
              <div className="space-y-2">
                <h4 className="text-xs font-black uppercase text-slate-400 tracking-widest">Description</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{selectedVehicle.description}</p>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* MODAL: SELL AD FORM WITH MULTI-IMAGE DRILLDOWN */}
      {showSellModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative">
            
            {/* Header */}
            <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-indigo-600/15 rounded-xl text-indigo-400">
                  <Award size={18} />
                </div>
                <div>
                  <h2 className="text-lg font-black text-white">Vehigo Rapid Listing Ad</h2>
                  <p className="text-xs text-slate-500">Fast tracking verified cars & bikes</p>
                </div>
              </div>
              <button 
                type="button"
                onClick={() => {
                  setUploadedImages([]);
                  setShowSellModal(false);
                }}
                className="p-2 bg-slate-950/60 backdrop-blur-md text-slate-400 hover:text-white rounded-xl"
              >
                <X size={18} />
              </button>
            </div>

            {/* Forms body */}
            <form onSubmit={handleInitiateAdLaunch} className="p-6 space-y-5">
              
              {/* Type Switch */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSellForm({...sellForm, type: 'car', category: 'Supercars'})}
                  className={`py-3 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 border transition ${
                    sellForm.type === 'car' 
                      ? 'bg-indigo-600 border-indigo-500 text-white' 
                      : 'bg-slate-950 border-slate-800 text-slate-400'
                  }`}
                >
                  <Car size={14} />
                  <span>4-Wheeler (Car)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSellForm({...sellForm, type: 'bike', category: 'Sports Bikes'})}
                  className={`py-3 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 border transition ${
                    sellForm.type === 'bike' 
                      ? 'bg-indigo-600 border-indigo-500 text-white' 
                      : 'bg-slate-950 border-slate-800 text-slate-400'
                  }`}
                >
                  <Bike size={14} />
                  <span>2-Wheeler (Bike)</span>
                </button>
              </div>

              {/* Dynamic Category dropdown */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase">Category Segment</label>
                <select 
                  value={sellForm.category}
                  onChange={(e) => setSellForm({...sellForm, category: e.target.value})}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                >
                  {sellForm.type === 'car' ? (
                    <>
                      <option value="Supercars">Supercars</option>
                      <option value="Sedans">Sedans</option>
                      <option value="Electric">Electric Cars</option>
                    </>
                  ) : (
                    <>
                      <option value="Sports Bikes">Sports Bikes</option>
                      <option value="Cruisers">Cruisers</option>
                      <option value="Electric Scooters">Electric Scooters</option>
                    </>
                  )}
                </select>
              </div>

              {/* Title Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase">Listing Title</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. BMW X5 M Sport, Royal Enfield Interceptor 650"
                  value={sellForm.title}
                  onChange={(e) => setSellForm({...sellForm, title: e.target.value})}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                />
              </div>

              {/* Grid: Brand, Model, Year */}
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Brand</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. BMW" 
                    value={sellForm.brand}
                    onChange={(e) => setSellForm({...sellForm, brand: e.target.value})}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-3 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Model</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. X5" 
                    value={sellForm.model}
                    onChange={(e) => setSellForm({...sellForm, model: e.target.value})}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-3 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Year</label>
                  <input 
                    type="number" 
                    required
                    min="2010" 
                    max="2027" 
                    value={sellForm.year}
                    onChange={(e) => setSellForm({...sellForm, year: parseInt(e.target.value) || 2025})}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-3 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              {/* Contact Information Fields */}
              <div className="space-y-3 p-4 bg-slate-950/40 rounded-2xl border border-slate-800/80">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                  <User size={13} className="text-orange-500" />
                  <span>Seller Contact Information</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Contact Phone *</label>
                    <input 
                      type="text" 
                      required
                      placeholder="+91 XXXXX XXXXX"
                      value={sellForm.sellerPhone}
                      onChange={(e) => setSellForm({...sellForm, sellerPhone: e.target.value})}
                      className="w-full bg-slate-900 border border-slate-850 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Contact Email</label>
                    <input 
                      type="email" 
                      placeholder="e.g. aditya@gmail.com"
                      value={sellForm.sellerEmail}
                      onChange={(e) => setSellForm({...sellForm, sellerEmail: e.target.value})}
                      className="w-full bg-slate-900 border border-slate-850 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Seller Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Aditya Raj"
                    value={sellForm.sellerName}
                    onChange={(e) => setSellForm({...sellForm, sellerName: e.target.value})}
                    className="w-full bg-slate-900 border border-slate-850 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none"
                  />
                </div>
              </div>

              {/* Interactive Coordinate Pin Selector Map */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase flex items-center gap-1.5">
                  <MapPin size={14} className="text-orange-500" />
                  <span>Interactive Coordinate Pin Selector</span>
                </label>
                <div className="bg-slate-950 border border-slate-850 p-3 rounded-2xl relative h-[180px] cursor-crosshair overflow-hidden">
                  
                  {/* Local Map Overlay Grid */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:20px_20px] opacity-35" />
                  
                  <div 
                    className="absolute inset-0 z-10" 
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const xPercent = Math.round(((e.clientX - rect.left) / rect.width) * 100);
                      const yPercent = Math.round(((e.clientY - rect.top) / rect.height) * 100);
                      setSellForm({ ...sellForm, mapX: xPercent, mapY: yPercent });
                      triggerToast(`📍 Set physical coordinates to X: ${xPercent}%, Y: ${yPercent}%`);
                    }}
                  />

                  <div className="absolute top-4 left-6 text-[9px] text-slate-500 font-bold z-0 pointer-events-none">Boring Road District</div>
                  <div className="absolute bottom-6 right-8 text-[9px] text-slate-500 font-bold z-0 pointer-events-none">Bailey Road Sectors</div>

                  {/* Active Selected Location Pin */}
                  <div 
                    className="absolute h-6 w-6 z-20 pointer-events-none transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center text-orange-500 animate-pulse"
                    style={{ left: `${sellForm.mapX}%`, top: `${sellForm.mapY}%` }}
                  >
                    <MapPin size={22} className="fill-orange-500/20" />
                  </div>

                  <span className="absolute bottom-2 left-2 bg-slate-900 border border-slate-800 text-[9px] text-indigo-300 font-bold px-2 py-0.5 rounded-md z-20">
                    Click anywhere on grid map above to drop custom coordinate pin
                  </span>
                </div>
              </div>

              {/* Grid: Price, Kilometers, fuel */}
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Price (₹)</label>
                  <input 
                    type="number" 
                    required
                    placeholder="e.g. 450000" 
                    value={sellForm.price}
                    onChange={(e) => setSellForm({...sellForm, price: e.target.value})}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-3 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 font-bold text-green-400"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">KMs Driven</label>
                  <input 
                    type="text" 
                    placeholder="e.g. 12,000" 
                    value={sellForm.mileage}
                    onChange={(e) => setSellForm({...sellForm, mileage: e.target.value})}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-3 text-xs text-slate-200 focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Fuel</label>
                  <select 
                    value={sellForm.fuel}
                    onChange={(e) => setSellForm({...sellForm, fuel: e.target.value})}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-3 text-xs text-slate-200 focus:outline-none"
                  >
                    <option value="Petrol">Petrol</option>
                    <option value="Diesel">Diesel</option>
                    <option value="Electric">Electric</option>
                  </select>
                </div>
              </div>

              {/* Transmission / Location */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Transmission</label>
                  <select 
                    value={sellForm.transmission}
                    onChange={(e) => setSellForm({...sellForm, transmission: e.target.value})}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-3 text-xs text-slate-200 focus:outline-none"
                  >
                    <option value="Automatic">Automatic</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">City Region / Area</label>
                  <input 
                    type="text" 
                    placeholder="Boring Road, Patna" 
                    value={sellForm.location}
                    onChange={(e) => setSellForm({...sellForm, location: e.target.value})}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-3 text-xs text-slate-200 focus:outline-none"
                  />
                </div>
              </div>

              {/* MULTI-IMAGE DRILLDOWN PICTURE FILE UPLOADER */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase flex items-center gap-1.5">
                  <Upload size={14} className="text-indigo-400" />
                  <span>Upload Actual Vehicle Pictures (Up to 3 Photos)</span>
                </label>
                <div className="bg-slate-950 border-2 border-dashed border-slate-800 hover:border-indigo-500/50 rounded-2xl p-4 transition text-center relative">
                  <input 
                    type="file" 
                    ref={fileInputRef}
                    multiple
                    accept="image/*"
                    onChange={handleImageFileChange}
                    className="hidden"
                  />
                  
                  {/* Thumbnails Row preview */}
                  {uploadedImages.length > 0 ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-3 gap-2.5 max-w-sm mx-auto">
                        {uploadedImages.map((imgUrl, idx) => (
                          <div key={idx} className="relative h-20 rounded-xl overflow-hidden group border border-slate-800">
                            <img src={imgUrl} alt="Upload thumb" className="w-full h-full object-cover" />
                            <button 
                              type="button"
                              onClick={() => handleRemoveUploadedImage(idx)}
                              className="absolute top-1 right-1 p-1 bg-red-600 rounded-lg text-white hover:bg-red-700 transition"
                            >
                              <X size={10} />
                            </button>
                          </div>
                        ))}
                      </div>
                      
                      {uploadedImages.length < 3 && (
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="text-xs text-indigo-400 hover:underline font-semibold"
                        >
                          + Add More Photos ({uploadedImages.length}/3)
                        </button>
                      )}
                    </div>
                  ) : (
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className="cursor-pointer space-y-2 py-3"
                    >
                      <ImageIcon className="mx-auto text-slate-600 h-10 w-10" />
                      <div>
                        <p className="text-xs font-bold text-slate-300">Click to upload from storage</p>
                        <p className="text-[10px] text-slate-500">Select multiple files (JPEG / PNG / WebP)</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Fast selling ad packages */}
              <div className="space-y-2.5">
                <label className="text-xs font-bold text-slate-400 uppercase block">Fast Selling Booster Tier (Ad spotlight)</label>
                <div className="grid grid-cols-3 gap-2.5">
                  
                  {/* Basic Free */}
                  <label className={`border rounded-2xl p-3 flex flex-col justify-between text-left cursor-pointer transition ${
                    sellForm.premiumTier === 'basic' ? 'bg-slate-950 border-slate-700' : 'bg-slate-950/20 border-slate-800/60'
                  }`}>
                    <input 
                      type="radio" 
                      name="premiumTier" 
                      value="basic" 
                      checked={sellForm.premiumTier === 'basic'}
                      onChange={() => setSellForm({...sellForm, premiumTier: 'basic'})}
                      className="accent-indigo-500 self-end mb-1"
                    />
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Basic</span>
                      <p className="text-[10px] font-semibold text-slate-200 mt-1">Free Listing</p>
                    </div>
                  </label>

                  {/* Gold */}
                  <label className={`border rounded-2xl p-3 flex flex-col justify-between text-left cursor-pointer transition ${
                    sellForm.premiumTier === 'gold' ? 'bg-orange-500/10 border-orange-500' : 'bg-slate-950/20 border-slate-800/60'
                  }`}>
                    <input 
                      type="radio" 
                      name="premiumTier" 
                      value="gold" 
                      checked={sellForm.premiumTier === 'gold'}
                      onChange={() => setSellForm({...sellForm, premiumTier: 'gold'})}
                      className="accent-orange-500 self-end mb-1"
                    />
                    <div>
                      <span className="text-[10px] font-black text-orange-400 uppercase flex items-center gap-1">
                        <Sparkles size={10} className="fill-orange-400" /> Gold
                      </span>
                      <p className="text-[10px] font-bold text-slate-200 mt-1">₹1,499 Charges</p>
                    </div>
                  </label>

                  {/* Platinum Lightning VIP */}
                  <label className={`border rounded-2xl p-3 flex flex-col justify-between text-left cursor-pointer transition ${
                    sellForm.premiumTier === 'platinum' ? 'bg-indigo-600/20 border-indigo-500' : 'bg-slate-950/20 border-slate-800/60'
                  }`}>
                    <input 
                      type="radio" 
                      name="premiumTier" 
                      value="platinum" 
                      checked={sellForm.premiumTier === 'platinum'}
                      onChange={() => setSellForm({...sellForm, premiumTier: 'platinum'})}
                      className="accent-indigo-500 self-end mb-1"
                    />
                    <div>
                      <span className="text-[10px] font-black text-indigo-400 uppercase flex items-center gap-1">
                        <Zap size={10} className="fill-indigo-400" /> Platinum
                      </span>
                      <p className="text-[10px] font-bold text-slate-200 mt-1">₹3,999 Charges</p>
                    </div>
                  </label>

                </div>
              </div>

              {/* Submit CTA */}
              <button 
                type="submit"
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-indigo-600 hover:from-orange-600 hover:to-indigo-700 text-white font-black text-sm shadow-xl shadow-indigo-600/20 flex items-center justify-center gap-2 transform active:scale-98 transition-all"
              >
                <Zap size={16} />
                <span>
                  {sellForm.premiumTier === 'basic' ? 'LAUNCH FREE AD' : `PROCEED TO SECURE PAYMENT`}
                </span>
              </button>

            </form>

          </div>
        </div>
      )}

      {/* SECURE MOCK CHECKOUT PORTAL */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border-2 border-indigo-500/40 rounded-3xl max-w-md w-full shadow-2xl overflow-hidden relative animate-slide-up">
            
            {/* Header */}
            <div className="p-6 bg-slate-950/60 border-b border-slate-850 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CreditCard className="text-indigo-400" />
                <h3 className="font-extrabold text-sm uppercase tracking-wider text-white">Vehigo Checkout Payment</h3>
              </div>
              <button 
                onClick={() => {
                  setShowPaymentModal(false);
                  setPendingListing(null);
                }}
                className="text-slate-400 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            {/* Payment Body */}
            {isPaying ? (
              /* Spinner Loader state */
              <div className="p-10 text-center space-y-4">
                <div className="h-12 w-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto" />
                <p className="text-sm font-bold text-slate-200 animate-pulse">Contacting Secure Bank Gateway...</p>
                <p className="text-xs text-slate-500">Processing verification tokens</p>
              </div>
            ) : paymentDone ? (
              /* Success confirmation state */
              <div className="p-10 text-center space-y-4">
                <div className="h-14 w-14 bg-green-500 rounded-full flex items-center justify-center mx-auto text-white shadow-lg animate-bounce">
                  <Check size={28} />
                </div>
                <h4 className="text-lg font-black text-white">Payment Received Successfully!</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Your spotlight ad is now priority-ranked. Expect instant incoming buyer bids.
                </p>
              </div>
            ) : (
              /* Standard Payment Input */
              <form onSubmit={handleMockPaymentProcess} className="p-6 space-y-5">
                
                {/* Package detail sheet */}
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-850 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-bold">Boosting Plan selected</p>
                    <p className="text-sm font-black text-white capitalize">{sellForm.premiumTier} Boost Spot</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-slate-500 uppercase font-bold">Charges Due</p>
                    <p className="text-lg font-black text-green-400">
                      {sellForm.premiumTier === 'gold' ? '₹1,499' : '₹3,999'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2 text-[10px] text-slate-400 bg-indigo-950/20 p-3 rounded-xl border border-indigo-900/30">
                  <ShieldAlert size={16} className="text-indigo-400 flex-shrink-0" />
                  <p>Safe sandbox payment. Real cash charges will NOT be debited. Enter any dummy billing data to confirm transaction.</p>
                </div>

                {/* Card input */}
                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Card Holder Name</label>
                    <input 
                      type="text" 
                      required 
                      defaultValue="Aditya Raj" 
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none font-semibold" 
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Debit / Credit Card Number</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        required 
                        maxLength="19"
                        placeholder="4111 •••• •••• ••••" 
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-3 py-2.5 text-xs text-slate-200 focus:outline-none" 
                      />
                      <CreditCard size={14} className="absolute left-3.5 top-3.5 text-slate-500" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Expiry Date</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="MM / YY" 
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">CVV Code</label>
                      <input 
                        type="password" 
                        required 
                        maxLength="3"
                        placeholder="•••" 
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none" 
                      />
                    </div>
                  </div>
                </div>

                {/* Checkout CTA */}
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-lg transition"
                >
                  Confirm Sandbox Payment
                </button>

              </form>
            )}

          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-900 bg-slate-950 py-8 px-4 text-center text-xs text-slate-500 space-y-2 font-mono">
        <p className="font-extrabold text-slate-400 text-sm font-sans">VEHIGO DIGITAL MARKETPLACE</p>
        <p>© 2026 Vehigo Technologies Inc. Designed for premium high-velocity automobile transactions.</p>
        <div className="flex justify-center gap-4 text-slate-400 pt-2 font-medium font-sans">
          <a href="#" onClick={(e) => { e.preventDefault(); triggerToast("Safe seller handbook simulation loaded."); }} className="hover:text-indigo-400 transition">Buyer Shield Policy</a>
          <span>•</span>
          <a href="#" onClick={(e) => { e.preventDefault(); triggerToast("Verification criteria simulated successfully."); }} className="hover:text-indigo-400 transition">RC Verification Rules</a>
          <span>•</span>
          <a href="#" onClick={(e) => { e.preventDefault(); triggerToast("Partner dealership network: Patna, Patna City, Bihar."); }} className="hover:text-indigo-400 transition">Dealer Networks</a>
        </div>
      </footer>

    </div>
  );
}