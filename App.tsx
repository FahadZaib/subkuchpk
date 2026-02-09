
import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { AppRoute, Product, CartItem, User, Banner, CarouselSlide, TeamMember, GalleryImage, Offer, Category, Order, ContactQuery, SiteSettings } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import Account from './pages/Account';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import About from './pages/About';
import Contact from './pages/Contact';
import Tracking from './pages/Tracking';
import { MOCK_PRODUCTS, CATEGORIES as INITIAL_CATEGORIES } from './constants';
import { getAIGroundedSearch } from './services/gemini';

const DEFAULT_BANNER: Banner = {
  tagline: "Biggest Sale of the Season",
  title: "Everything You Need, All In One Place.",
  subtitle: "Discover thousands of products from local and international brands at unbeatable prices. From gadgets to fashion - we have it all!",
  cta: "Shop Now",
  image: "https://picsum.photos/seed/shopping/1920/1080"
};

const INITIAL_SLIDES: CarouselSlide[] = [
  {
    id: 's1',
    tagline: "WINTER COLLECTION 2024",
    title: "Elevate Your Style Every Single Day.",
    subtitle: "Discover the premium winter collection. Fixed 200 PKR delivery / Free over 10,000 PKR.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1920",
    cta: "Explore Fashion",
    route: `${AppRoute.SHOP}?category=apparel`
  },
  {
    id: 's2',
    tagline: "TECH & GADGETS",
    title: "The Future of Innovation is Here.",
    subtitle: "Upgrade your lifestyle with the latest gadgets. Free delivery on orders over 10,000 PKR.",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1920",
    cta: "Shop Electronics",
    route: `${AppRoute.SHOP}?category=electronics`
  }
];

const INITIAL_TEAM: TeamMember[] = [
  { id: '1', name: 'Zohaib Ahmed', role: 'Founder & CEO', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400' },
  { id: '2', name: 'Sara Khan', role: 'Head of Fashion', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400' },
  { id: '3', name: 'Hamza Malik', role: 'Tech Lead', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400' },
  { id: '4', name: 'Ayesha Aziz', role: 'Customer Happiness', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400' }
];

const INITIAL_GALLERY: GalleryImage[] = [
  { id: 'g1', url: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600', caption: 'Fashion for all seasons' },
  { id: 'g2', url: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600', caption: 'Modern kitchen essentials' },
  { id: 'g3', url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600', caption: 'The latest gadgets' },
  { id: 'g4', url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600', caption: 'Shop premium brands' }
];

const useLocation = () => {
  const [hash, setHash] = useState(window.location.hash || '#/');
  useEffect(() => {
    const handleHashChange = () => { setHash(window.location.hash || '#/'); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);
  const navigate = (to: string) => { window.location.hash = to; };
  return { hash, navigate };
};

const App: React.FC = () => {
  const { hash, navigate } = useLocation();
  
  const safeSave = (key: string, data: any) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
      console.warn(`Failed to save ${key} to localStorage:`, e);
    }
  };

  const [registeredUsers, setRegisteredUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('sk_users');
    return saved ? JSON.parse(saved) : [{ 
      id: 'admin1', 
      name: 'Super Admin', 
      email: 'adminfahad125@subkuch.pk', 
      phone: '03022634841',
      role: 'admin',
      permissions: { canManageProducts: true, canManageUsers: true, canManageSite: true }
    }];
  });

  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('sk_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('sk_products');
    return saved ? JSON.parse(saved) : MOCK_PRODUCTS.map((p, i) => ({...p, isLatest: i < 4}));
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem('sk_categories');
    return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('sk_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [subscribers, setSubscribers] = useState<string[]>(() => {
    const saved = localStorage.getItem('sk_subscribers');
    return saved ? JSON.parse(saved) : [];
  });

  const [contactQueries, setContactQueries] = useState<ContactQuery[]>(() => {
    const saved = localStorage.getItem('sk_queries');
    return saved ? JSON.parse(saved) : [];
  });

  const [aboutContent, setAboutContent] = useState(() => {
    const saved = localStorage.getItem('sk_about_cms');
    return saved ? JSON.parse(saved) : {
      title: "Everything in One Place.",
      description: "Welcome to SubKuch.pk, Pakistan's fastest-growing one-stop marketplace for quality products and exceptional service.",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800",
      stats: { customers: "50K+", products: "10K+" }
    };
  });

  const [siteSettings, setSiteSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('sk_site_settings');
    return saved ? JSON.parse(saved) : {
      showMegaSale: true,
      showFlashSale: true
    };
  });

  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(() => {
    const saved = localStorage.getItem('sk_team');
    return saved ? JSON.parse(saved) : INITIAL_TEAM;
  });

  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>(() => {
    const saved = localStorage.getItem('sk_gallery');
    return saved ? JSON.parse(saved) : INITIAL_GALLERY;
  });

  const [carouselSlides, setCarouselSlides] = useState<CarouselSlide[]>(() => {
    const saved = localStorage.getItem('sk_slides');
    return saved ? JSON.parse(saved) : INITIAL_SLIDES;
  });

  const [banner, setBanner] = useState<Banner>(() => {
    const saved = localStorage.getItem('sk_banner');
    return saved ? JSON.parse(saved) : DEFAULT_BANNER;
  });

  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('sk_wishlist');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchResults, setSearchResults] = useState<Product[] | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => { safeSave('sk_users', registeredUsers); }, [registeredUsers]);
  useEffect(() => { safeSave('sk_products', products); }, [products]);
  useEffect(() => { safeSave('sk_categories', categories); }, [categories]);
  useEffect(() => { safeSave('sk_orders', orders); }, [orders]);
  useEffect(() => { safeSave('sk_subscribers', subscribers); }, [subscribers]);
  useEffect(() => { safeSave('sk_queries', contactQueries); }, [contactQueries]);
  useEffect(() => { safeSave('sk_about_cms', aboutContent); }, [aboutContent]);
  useEffect(() => { safeSave('sk_site_settings', siteSettings); }, [siteSettings]);
  useEffect(() => { safeSave('sk_team', teamMembers); }, [teamMembers]);
  useEffect(() => { safeSave('sk_gallery', galleryImages); }, [galleryImages]);
  useEffect(() => { safeSave('sk_slides', carouselSlides); }, [carouselSlides]);
  useEffect(() => { safeSave('sk_banner', banner); }, [banner]);
  useEffect(() => { safeSave('sk_wishlist', wishlist); }, [wishlist]);
  useEffect(() => {
    if (user) safeSave('sk_current_user', user);
    else localStorage.removeItem('sk_current_user');
  }, [user]);

  const onAddToCart = (product: Product) => {
    if (product.stock <= 0) { alert("Sorry, this item is out of stock!"); return; }
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const onToggleWishlist = (productId: string) => {
    setWishlist(prev => prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]);
  };

  const onPlaceOrder = (newOrder: Order) => {
    setOrders(prev => [newOrder, ...prev]);
    setProducts(prev => prev.map(p => {
      const cartItem = newOrder.items.find(item => item.id === p.id);
      if (cartItem) return { ...p, stock: Math.max(0, p.stock - cartItem.quantity) };
      return p;
    }));
    setCart([]);
  };

  const onSubscribe = (email: string) => {
    if (!email || !email.includes('@')) return false;
    if (subscribers.includes(email)) return true;
    setSubscribers(prev => [...prev, email]);
    return true;
  };

  const onContactSubmit = (query: ContactQuery) => {
    setContactQueries(prev => [query, ...prev]);
  };

  const handleRegister = (newUser: User) => {
    setRegisteredUsers(prev => [...prev, newUser]);
    setUser(newUser);
    navigate(AppRoute.HOME);
  };

  const handleLogin = (email: string, pass: string) => {
    if (email === 'adminfahad125@subkuch.pk' && pass === 'Fahad125@') {
      const rootAdmin = registeredUsers.find(u => u.email === 'adminfahad125@subkuch.pk');
      if (rootAdmin) { setUser(rootAdmin); navigate(AppRoute.DASHBOARD); return true; }
    }
    const foundUser = registeredUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (foundUser) {
      if (foundUser.isBlocked) { alert("Account Deactivated."); return false; }
      setUser(foundUser); 
      if (foundUser.role === 'admin') navigate(AppRoute.DASHBOARD);
      else navigate(AppRoute.HOME); 
      return true; 
    }
    return false;
  };

  const handleSocialAuth = (provider: 'google' | 'facebook') => {
    const mockUser: User = {
      id: `s_${provider}_${Date.now()}`,
      name: provider === 'google' ? 'Google User' : 'Facebook Friend',
      email: `${provider.toLowerCase()}@social.com`,
      avatar: provider === 'google' ? 'https://lh3.googleusercontent.com/a/ACg8ocL...' : 'https://graph.facebook.com/...',
      role: 'user'
    };
    const existing = registeredUsers.find(u => u.email === mockUser.email);
    if (existing) setUser(existing);
    else {
      setRegisteredUsers(prev => [...prev, mockUser]);
      setUser(mockUser);
    }
    navigate(AppRoute.HOME);
  };

  const onUpdateProduct = (updatedProduct: Product) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const onSearch = async (query: string) => {
    if (!query.trim()) { setSearchResults(null); return; }
    setIsSearching(true);
    navigate(AppRoute.SHOP);
    const results = await getAIGroundedSearch(query, products);
    setSearchResults(results);
    setIsSearching(false);
  };

  const renderPage = () => {
    const path = hash.split('?')[0];
    const queryStr = hash.split('?')[1] || '';
    const queryParams = new URLSearchParams(queryStr);

    if (path === AppRoute.HOME || path === '#/') {
      return (
        <Home 
          onNavigate={navigate} 
          onAddToCart={onAddToCart} 
          wishlist={wishlist} 
          onToggleWishlist={onToggleWishlist} 
          products={products}
          carouselSlides={carouselSlides}
          onSubscribe={onSubscribe}
          siteSettings={siteSettings}
          galleryImages={galleryImages}
        />
      );
    }
    
    if (path === AppRoute.SHOP) {
      return (
        <Shop 
          initialCategory={queryParams.get('category') || undefined} 
          onNavigate={navigate} 
          onAddToCart={onAddToCart} 
          wishlist={wishlist}
          onToggleWishlist={onToggleWishlist}
          searchResults={searchResults}
          isSearching={isSearching}
          clearSearch={() => setSearchResults(null)}
          products={products}
          categories={categories}
        />
      );
    }

    if (path.startsWith('#/product/')) {
      const productId = path.replace('#/product/', '');
      const product = products.find(p => p.id === productId);
      if (!product) return <div className="p-20 text-center font-bold text-gray-400">Item not found.</div>;
      return (
        <ProductDetail 
          productId={productId} 
          onNavigate={navigate} 
          onAddToCart={onAddToCart} 
          wishlist={wishlist} 
          onToggleWishlist={onToggleWishlist} 
          products={products}
          onUpdateProduct={onUpdateProduct}
          user={user}
        />
      );
    }

    if (path === AppRoute.CHECKOUT) return <Checkout cart={cart} user={user} onNavigate={navigate} onPlaceOrder={onPlaceOrder} />;

    if (path === AppRoute.ACCOUNT) {
      if (!user) { navigate(AppRoute.LOGIN); return null; }
      return (
        <Account 
          onNavigate={navigate} 
          wishlist={wishlist} 
          onToggleWishlist={onToggleWishlist} 
          onAddToCart={onAddToCart} 
          onLogout={() => setUser(null)} 
          user={user} 
          onUpdateUser={(updated) => {
            setUser(updated);
            setRegisteredUsers(prev => prev.map(u => u.id === updated.id ? updated : u));
          }} 
          orders={orders.filter(o => o.customerEmail === user.email)}
          onUpdateOrders={setOrders}
          allOrders={orders}
        />
      );
    }

    if (path === AppRoute.DASHBOARD) {
      if (!user || user.role !== 'admin') { navigate(AppRoute.HOME); return null; }
      return (
        <AdminDashboard 
          onNavigate={navigate} 
          products={products}
          onUpdateProducts={setProducts}
          categories={categories}
          onUpdateCategories={setCategories}
          users={registeredUsers}
          onUpdateUsers={setRegisteredUsers}
          orders={orders}
          onUpdateOrders={setOrders}
          currentUser={user}
          banner={banner}
          onUpdateBanner={setBanner}
          carouselSlides={carouselSlides}
          onUpdateSlides={setCarouselSlides}
          teamMembers={teamMembers}
          onUpdateTeam={setTeamMembers}
          galleryImages={galleryImages}
          onUpdateGallery={setGalleryImages}
          subscribers={subscribers}
          contactQueries={contactQueries}
          aboutContent={aboutContent}
          onUpdateAbout={setAboutContent}
          siteSettings={siteSettings}
          onUpdateSiteSettings={setSiteSettings}
        />
      );
    }

    if (path === AppRoute.TRACKING) return <Tracking orders={orders} />;
    if (path === AppRoute.LOGIN) return <Login onNavigate={navigate} onLoginAttempt={handleLogin} onSocialAuth={handleSocialAuth} />;
    if (path === AppRoute.REGISTER) {
      return (
        <Register 
          onNavigate={navigate} 
          onRegister={handleRegister} 
          existingEmails={registeredUsers.map(u => u.email.toLowerCase())} 
          existingPhones={registeredUsers.map(u => u.phone || '')}
          onSocialAuth={handleSocialAuth} 
        />
      );
    }
    if (path === AppRoute.ABOUT) return <About content={aboutContent} teamMembers={teamMembers} />;
    if (path === AppRoute.CONTACT) return <Contact onSubmit={onContactSubmit} />;
    
    return <div className="p-20 text-center"><h2 className="text-3xl font-black text-gray-900">404: Not Found</h2><button onClick={() => navigate(AppRoute.HOME)} className="bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold mt-4">Go Home</button></div>;
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-emerald-100">
      <Header cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} onNavigate={navigate} onOpenCart={() => setIsCartOpen(true)} onSearch={onSearch} user={user} categories={categories} orders={orders} />
      <main className="flex-grow">{renderPage()}</main>
      <Footer />
      {isCartOpen && <div className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl transition-transform duration-300 transform ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between"><h2 className="text-xl font-black">Shopping Cart</h2><button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-gray-50 rounded-full transition-colors"><X /></button></div>
          <div className="flex-grow overflow-y-auto p-6 space-y-6 no-scrollbar">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4 text-3xl">🛒</div>
                <h3 className="font-bold text-gray-900">Your cart is empty</h3>
              </div>
            ) : cart.map(item => (
              <div key={item.id} className="flex gap-4 group">
                <img src={item.images[0]} className="w-16 h-20 object-cover rounded-xl shadow-sm" />
                <div className="flex-grow">
                  <h4 className="text-sm font-bold text-gray-900 line-clamp-1">{item.name}</h4>
                  <p className="text-emerald-600 font-black text-sm">Rs. {item.price.toLocaleString()}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <button onClick={() => setCart(prev => prev.map(p => p.id === item.id ? {...p, quantity: Math.max(0, p.quantity - 1)} : p).filter(p => p.quantity > 0))} className="w-7 h-7 rounded-lg bg-gray-50 flex items-center justify-center border text-xs font-black">-</button>
                    <span className="text-xs font-black w-4 text-center">{item.quantity}</span>
                    <button onClick={() => setCart(prev => prev.map(p => p.id === item.id ? {...p, quantity: p.quantity + 1} : p))} className="w-7 h-7 rounded-lg bg-gray-50 flex items-center justify-center border text-xs font-black">+</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {cart.length > 0 && (
            <div className="p-8 border-t space-y-6 bg-gray-50/50">
              <div className="flex justify-between font-black text-gray-900">
                <span className="text-sm uppercase tracking-widest text-gray-400">Subtotal</span>
                <span className="text-lg">Rs. {cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toLocaleString()}</span>
              </div>
              <button onClick={() => { setIsCartOpen(false); navigate(AppRoute.CHECKOUT); }} className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-black text-sm shadow-xl hover:bg-emerald-700 transition-all">Proceed to Checkout</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
