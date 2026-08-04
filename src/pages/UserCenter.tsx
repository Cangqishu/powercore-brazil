import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  User as UserIcon,
  Mail,
  Building2,
  Phone,
  Globe,
  LogOut,
  Save,
  AlertCircle,
  CheckCircle2,
  FileText,
  ShoppingBag,
  Package,
  ChevronRight,
} from 'lucide-react';
import { useAuthStore } from '@/stores/auth';
import { supabase } from '@/lib/supabase';

interface QuoteRequest {
  id: string;
  product_model: string | null;
  product_type: string | null;
  status: string;
  message: string | null;
  created_at: string;
}

interface OrderItem {
  product_model: string;
  product_name: string;
  quantity: number;
  unit_price: number;
  total_price: number;
}

interface Order {
  id: string;
  order_number: string;
  items: OrderItem[];
  total: number;
  payment_method: string;
  payment_status: string;
  order_status: string;
  created_at: string;
}

type TabType = 'profile' | 'quotes' | 'orders';

export default function UserCenter() {
  const navigate = useNavigate();
  const { user, profile, signOut, updateProfile, fetchProfile } = useAuthStore();

  const [activeTab, setActiveTab] = useState<TabType>('profile');
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [error, setError] = useState('');
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [loadingQuotes, setLoadingQuotes] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  useEffect(() => {
    if (profile) {
      setFullName(profile.full_name || '');
      setCompany(profile.company || '');
      setPhone(profile.phone || '');
      setCountry(profile.country || '');
    }
  }, [profile]);

  useEffect(() => {
    if (user) {
      loadQuotes();
      loadOrders();
    }
  }, [user]);

  const loadQuotes = async () => {
    if (!user) return;
    setLoadingQuotes(true);
    try {
      const { data, error } = await supabase
        .from('quote_requests')
        .select('id, product_model, product_type, status, message, created_at')
        .eq('email', user.email)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Failed to load quotes:', error);
      } else if (data) {
        setQuotes(data as QuoteRequest[]);
      }
    } catch (err) {
      console.error('Quotes fetch error:', err);
    } finally {
      setLoadingQuotes(false);
    }
  };

  const loadOrders = async () => {
    if (!user) return;
    setLoadingOrders(true);
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('id, order_number, items, total, payment_method, payment_status, order_status, created_at')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Failed to load orders:', error);
      } else if (data) {
        setOrders(data as Order[]);
      }
    } catch (err) {
      console.error('Orders fetch error:', err);
    } finally {
      setLoadingOrders(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaveSuccess(false);
    setError('');

    const { error: updateError } = await updateProfile({
      full_name: fullName,
      company: company || null,
      phone: phone || null,
      country: country || null,
    });

    if (updateError) {
      setError(updateError);
    } else {
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }
    setSaving(false);
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/', { replace: true });
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'contacted':
        return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      case 'quoted':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'closed':
        return 'bg-green-500/10 text-green-400 border-green-500/20';
      default:
        return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  const getOrderStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      case 'confirmed':
      case 'processing':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'shipped':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'delivered':
        return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'cancelled':
        return 'bg-red-500/10 text-red-400 border-red-500/20';
      default:
        return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  const tabs: { id: TabType; label: string; icon: typeof UserIcon }[] = [
    { id: 'profile', label: 'Profile', icon: UserIcon },
    { id: 'quotes', label: 'My Quotes', icon: FileText },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
  ];

  return (
    <div className="min-h-screen bg-tech-dark pt-24 pb-16">
      <Helmet>
        <title>My Account | PowerCore</title>
        <meta name="description" content="Manage your PowerCore account, view quotes and orders." />
      </Helmet>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-r from-tech-blue to-tech-green rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-xl font-bold text-tech-dark">
                {(profile?.full_name || user?.email || 'U').charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">
                {profile?.full_name || 'My Account'}
              </h1>
              <p className="text-gray-400 text-sm">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={handleSignOut}
            className="flex items-center gap-2 text-gray-400 hover:text-red-400 transition-colors text-sm font-medium px-4 py-2 rounded-lg border border-white/10 hover:border-red-500/20"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-white/10 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'text-tech-blue border-tech-blue'
                    : 'text-gray-400 border-transparent hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        {activeTab === 'profile' && (
          <div className="bg-tech-darker rounded-2xl p-6 sm:p-8 border border-white/5">
            <h2 className="text-lg font-semibold text-white mb-6">Profile Information</h2>

            {error && (
              <div className="mb-6 flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}

            {saveSuccess && (
              <div className="mb-6 flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-lg p-3">
                <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                <p className="text-green-400 text-sm">Profile updated successfully!</p>
              </div>
            )}

            <form onSubmit={handleSaveProfile} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-tech-dark border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-tech-blue transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Email (read-only)
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="email"
                      value={user?.email || ''}
                      disabled
                      className="w-full bg-tech-dark/50 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-gray-500 cursor-not-allowed"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Company
                  </label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full bg-tech-dark border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-tech-blue transition-colors"
                      placeholder="Your company"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Phone
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-tech-dark border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-tech-blue transition-colors"
                      placeholder="+1 234 567 890"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Country
                  </label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full bg-tech-dark border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-tech-blue transition-colors"
                      placeholder="Your country"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 bg-gradient-to-r from-tech-blue to-tech-green text-tech-dark font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save className="w-4 h-4" />
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        )}

        {activeTab === 'quotes' && (
          <div className="bg-tech-darker rounded-2xl p-6 sm:p-8 border border-white/5">
            <h2 className="text-lg font-semibold text-white mb-6">My Quote Requests</h2>

            {loadingQuotes ? (
              <div className="flex items-center justify-center py-12">
                <div className="w-8 h-8 border-4 border-tech-blue/30 border-t-tech-blue rounded-full animate-spin" />
              </div>
            ) : quotes.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 mb-4">You haven't submitted any quote requests yet.</p>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 text-tech-blue hover:text-tech-green transition-colors text-sm font-medium"
                >
                  Browse Products
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {quotes.map((quote) => (
                  <div
                    key={quote.id}
                    className="bg-tech-dark rounded-xl p-4 border border-white/5 hover:border-white/10 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-tech-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Package className="w-5 h-5 text-tech-blue" />
                        </div>
                        <div>
                          <p className="text-white font-medium text-sm">
                            {quote.product_model || quote.product_type || 'General Inquiry'}
                          </p>
                          <p className="text-gray-500 text-xs">{formatDate(quote.created_at)}</p>
                        </div>
                      </div>
                      <span className={`text-xs font-medium px-3 py-1 rounded-full border ${getStatusColor(quote.status)} capitalize`}>
                        {quote.status}
                      </span>
                    </div>
                    {quote.message && (
                      <p className="text-gray-400 text-sm mt-3 pl-13 line-clamp-2">
                        {quote.message}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="bg-tech-darker rounded-2xl p-6 sm:p-8 border border-white/5">
            <h2 className="text-lg font-semibold text-white mb-6">My Orders</h2>

            {loadingOrders ? (
              <div className="flex items-center justify-center py-12">
                <div className="w-8 h-8 border-4 border-tech-blue/30 border-t-tech-blue rounded-full animate-spin" />
              </div>
            ) : orders.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingBag className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 mb-2">No orders yet.</p>
                <p className="text-gray-500 text-sm mb-4">Browse our products and place your first order.</p>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 text-tech-blue hover:text-tech-green transition-colors text-sm font-medium"
                >
                  Browse Products
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="bg-tech-dark rounded-xl p-5 border border-white/5 hover:border-white/10 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-tech-green/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Package className="w-5 h-5 text-tech-green" />
                        </div>
                        <div>
                          <p className="text-white font-medium text-sm font-mono">{order.order_number}</p>
                          <p className="text-gray-500 text-xs">{formatDate(order.created_at)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs font-medium px-3 py-1 rounded-full border ${getOrderStatusColor(order.order_status)} capitalize`}>
                          {order.order_status}
                        </span>
                        <span className={`text-xs font-medium px-3 py-1 rounded-full border ${getOrderStatusColor(order.payment_status)} capitalize`}>
                          {order.payment_status}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between text-sm">
                          <span className="text-gray-300">
                            {item.product_model} <span className="text-gray-500">x{item.quantity}</span>
                          </span>
                          <span className="text-gray-400">${item.total_price.toLocaleString()}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-white/5">
                      <span className="text-gray-500 text-xs capitalize">
                        Payment: {order.payment_method.replace('_', ' ')}
                      </span>
                      <span className="text-tech-green font-bold">
                        ${order.total.toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
