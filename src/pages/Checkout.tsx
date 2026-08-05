import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowLeft,
  AlertCircle,
  CheckCircle2,
  Loader2,
  CreditCard,
  Truck,
  MapPin,
  Package,
  Lock,
} from 'lucide-react';
import { useCartStore } from '@/stores/cart';
import { useAuthStore } from '@/stores/auth';
import { supabase } from '@/lib/supabase';

type CheckoutStep = 'shipping' | 'payment' | 'review' | 'success';
type SubmitStatus = 'idle' | 'loading' | 'error';

interface ShippingInfo {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

interface PaymentInfo {
  method: 'wire_transfer' | 'credit_card' | 'paypal';
  notes: string;
}

export default function Checkout() {
  const navigate = useNavigate();
  const { items, getTotalPrice, clearCart } = useCartStore();
  const { user, profile } = useAuthStore();

  const [step, setStep] = useState<CheckoutStep>('shipping');
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [error, setError] = useState('');
  const [orderId, setOrderId] = useState('');

  const [shipping, setShipping] = useState<ShippingInfo>({
    fullName: profile?.full_name || '',
    email: user?.email || '',
    phone: profile?.phone || '',
    company: profile?.company || '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: profile?.country || '',
  });

  const [payment, setPayment] = useState<PaymentInfo>({
    method: 'wire_transfer',
    notes: '',
  });

  if (items.length === 0 && step !== 'success') {
    return (
      <div className="min-h-screen bg-tech-dark pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <Package className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h1 className="text-xl font-bold text-white mb-2">Your cart is empty</h1>
          <p className="text-gray-400 mb-6">Add products to your cart before checking out.</p>
          <Link to="/products" className="btn-primary inline-block">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  // 未登录用户跳转到登录页
  if (!user) {
    return (
      <div className="min-h-screen bg-tech-dark pt-24 pb-16 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-tech-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-tech-blue" />
          </div>
          <h1 className="text-xl font-bold text-white mb-2">Sign in to checkout</h1>
          <p className="text-gray-400 mb-6">Please sign in to your account to complete your purchase.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => navigate('/login', { state: { from: '/checkout' } })}
              className="btn-primary"
            >
              Sign In
            </button>
            <button
              onClick={() => navigate('/register', { state: { from: '/checkout' } })}
              className="btn-secondary"
            >
              Create Account
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('review');
  };

  const handlePlaceOrder = async () => {
    setStatus('loading');
    setError('');

    try {
      const orderData = {
        user_id: user?.id || null,
        order_number: `PC-${Date.now().toString(36).toUpperCase()}`,
        items: items.map((item) => ({
          product_id: item.id,
          product_model: item.model,
          product_name: item.name,
          capacity: item.capacity,
          category: item.category,
          quantity: item.quantity,
          unit_price: item.price,
          total_price: item.price * item.quantity,
        })),
        subtotal: getTotalPrice(),
        total: getTotalPrice(),
        shipping_address: {
          fullName: shipping.fullName,
          email: shipping.email,
          phone: shipping.phone,
          company: shipping.company,
          address: shipping.address,
          city: shipping.city,
          state: shipping.state,
          zipCode: shipping.zipCode,
          country: shipping.country,
        },
        payment_method: payment.method,
        notes: payment.notes || null,
        customer_email: shipping.email,
      };

      // 使用 RPC 函数 create_order 绕过 RLS 限制（支持游客和登录用户下单）
      const { data: rpcResult, error: rpcError } = await supabase
        .rpc('create_order', { order_data: orderData });

      if (rpcError) {
        console.error('Order RPC error:', rpcError);
        setStatus('error');
        setError('Failed to place order. Please try again.');
        return;
      }

      if (rpcResult && rpcResult.success === false) {
        console.error('Order creation failed:', rpcResult.error);
        setStatus('error');
        setError(`Order failed: ${rpcResult.error}`);
        return;
      }

      setOrderId(rpcResult?.order_number || orderData.order_number);
      clearCart();
      setStep('success');
    } catch (err) {
      console.error('Checkout error:', err);
      setStatus('error');
      setError('Network error. Please try again.');
    } finally {
      setStatus('idle');
    }
  };

  const steps = [
    { id: 'shipping', label: 'Shipping', icon: MapPin },
    { id: 'payment', label: 'Payment', icon: CreditCard },
    { id: 'review', label: 'Review', icon: Package },
  ] as const;

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-tech-dark pt-24 pb-16 flex items-center justify-center px-4">
        <Helmet>
          <title>Order Confirmed | PowerCore</title>
        </Helmet>
        <div className="max-w-md w-full text-center">
          <div className="w-20 h-20 bg-tech-green/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-tech-green" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-3">Order Placed Successfully!</h1>
          <p className="text-gray-400 mb-2">
            Your order number is:
          </p>
          <p className="text-tech-blue font-mono text-lg font-bold mb-6">{orderId}</p>
          <p className="text-gray-400 mb-8">
            We'll contact you within 24 hours to confirm payment and shipping details.
            A confirmation email has been sent to <span className="text-white">{shipping.email}</span>.
          </p>
          <div className="space-y-3">
            <Link to="/account" className="btn-primary block">
              View My Orders
            </Link>
            <Link to="/products" className="block text-gray-400 hover:text-white text-sm">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-tech-dark pt-24 pb-16">
      <Helmet>
        <title>Checkout | PowerCore</title>
      </Helmet>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/products" className="flex items-center gap-2 text-tech-blue hover:text-tech-green transition-colors mb-6 text-sm">
          <ArrowLeft className="w-4 h-4" />
          Back to Products
        </Link>

        <h1 className="text-2xl font-bold text-white mb-8">Checkout</h1>

        {/* Step Indicator */}
        <div className="flex items-center justify-center mb-10">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            const isActive = step === s.id;
            const isPast = steps.findIndex((x) => x.id === step) > idx;
            return (
              <div key={s.id} className="flex items-center">
                <div className={`flex items-center gap-2 ${isActive || isPast ? 'text-tech-blue' : 'text-gray-600'}`}>
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center border-2 ${
                    isActive ? 'border-tech-blue bg-tech-blue/10' : isPast ? 'border-tech-blue bg-tech-blue' : 'border-gray-700'
                  }`}>
                    {isPast ? <CheckCircle2 className="w-5 h-5" /> : <Icon className="w-4 h-4" />}
                  </div>
                  <span className="text-sm font-medium hidden sm:block">{s.label}</span>
                </div>
                {idx < steps.length - 1 && (
                  <div className={`w-12 sm:w-24 h-0.5 mx-2 ${isPast ? 'bg-tech-blue' : 'bg-gray-700'}`} />
                )}
              </div>
            );
          })}
        </div>

        {error && (
          <div className="mb-6 flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-lg p-3">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {step === 'shipping' && (
              <form onSubmit={handleShippingSubmit} className="bg-tech-darker rounded-2xl p-6 border border-white/5 space-y-5">
                <h2 className="text-lg font-semibold text-white mb-4">Shipping Information</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Full Name *</label>
                    <input
                      type="text" required value={shipping.fullName}
                      onChange={(e) => setShipping({ ...shipping, fullName: e.target.value })}
                      className="w-full bg-tech-dark border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-tech-blue"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Email *</label>
                    <input
                      type="email" required value={shipping.email}
                      onChange={(e) => setShipping({ ...shipping, email: e.target.value })}
                      className="w-full bg-tech-dark border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-tech-blue"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Phone *</label>
                    <input
                      type="tel" required value={shipping.phone}
                      onChange={(e) => setShipping({ ...shipping, phone: e.target.value })}
                      className="w-full bg-tech-dark border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-tech-blue"
                      placeholder="+1 234 567 890"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Company</label>
                    <input
                      type="text" value={shipping.company}
                      onChange={(e) => setShipping({ ...shipping, company: e.target.value })}
                      className="w-full bg-tech-dark border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-tech-blue"
                      placeholder="Company name"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-300 mb-2">Address *</label>
                    <input
                      type="text" required value={shipping.address}
                      onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
                      className="w-full bg-tech-dark border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-tech-blue"
                      placeholder="Street address"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">City *</label>
                    <input
                      type="text" required value={shipping.city}
                      onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                      className="w-full bg-tech-dark border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-tech-blue"
                      placeholder="City"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">State/Province *</label>
                    <input
                      type="text" required value={shipping.state}
                      onChange={(e) => setShipping({ ...shipping, state: e.target.value })}
                      className="w-full bg-tech-dark border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-tech-blue"
                      placeholder="State"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">ZIP Code *</label>
                    <input
                      type="text" required value={shipping.zipCode}
                      onChange={(e) => setShipping({ ...shipping, zipCode: e.target.value })}
                      className="w-full bg-tech-dark border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-tech-blue"
                      placeholder="00000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Country *</label>
                    <select
                      required value={shipping.country}
                      onChange={(e) => setShipping({ ...shipping, country: e.target.value })}
                      className="w-full bg-tech-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-tech-blue"
                    >
                      <option value="">Select country</option>
                      <option value="BR">Brazil</option>
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="MX">Mexico</option>
                      <option value="ZA">South Africa</option>
                      <option value="NG">Nigeria</option>
                      <option value="KE">Kenya</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
                <button type="submit" className="btn-primary w-full">
                  Continue to Payment
                </button>
              </form>
            )}

            {step === 'payment' && (
              <form onSubmit={handlePaymentSubmit} className="bg-tech-darker rounded-2xl p-6 border border-white/5 space-y-5">
                <h2 className="text-lg font-semibold text-white mb-4">Payment Method</h2>

                <div className="space-y-3">
                  {[
                    { id: 'wire_transfer', label: 'Wire Transfer / Bank Transfer', desc: 'Best for B2B orders. We\'ll send you bank details after order confirmation.' },
                    { id: 'credit_card', label: 'Credit Card (Coming Soon)', desc: 'Visa, MasterCard, American Express. Available soon.', disabled: true },
                    { id: 'paypal', label: 'PayPal (Coming Soon)', desc: 'Pay with your PayPal account. Available soon.', disabled: true },
                  ].map((method) => (
                    <label
                      key={method.id}
                      className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${
                        payment.method === method.id
                          ? 'border-tech-blue bg-tech-blue/5'
                          : 'border-white/10 hover:border-white/20'
                      } ${method.disabled ? 'opacity-40 cursor-not-allowed' : ''}`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={method.id}
                        checked={payment.method === method.id}
                        onChange={(e) => setPayment({ ...payment, method: e.target.value as PaymentInfo['method'] })}
                        disabled={method.disabled}
                        className="mt-1 accent-tech-blue"
                      />
                      <div>
                        <p className="text-white font-medium text-sm">{method.label}</p>
                        <p className="text-gray-400 text-xs mt-1">{method.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Order Notes (Optional)</label>
                  <textarea
                    rows={3}
                    value={payment.notes}
                    onChange={(e) => setPayment({ ...payment, notes: e.target.value })}
                    className="w-full bg-tech-dark border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-tech-blue resize-none"
                    placeholder="Special instructions for your order..."
                  />
                </div>

                <div className="flex gap-3">
                  <button type="button" onClick={() => setStep('shipping')} className="btn-secondary flex-1">
                    Back
                  </button>
                  <button type="submit" className="btn-primary flex-1">
                    Review Order
                  </button>
                </div>
              </form>
            )}

            {step === 'review' && (
              <div className="bg-tech-darker rounded-2xl p-6 border border-white/5 space-y-6">
                <h2 className="text-lg font-semibold text-white">Review Your Order</h2>

                {/* Shipping Review */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-medium text-gray-300 flex items-center gap-2">
                      <Truck className="w-4 h-4 text-tech-blue" />
                      Shipping Address
                    </h3>
                    <button onClick={() => setStep('shipping')} className="text-tech-blue text-xs hover:text-tech-green">
                      Edit
                    </button>
                  </div>
                  <div className="bg-tech-dark rounded-lg p-4 text-sm text-gray-400">
                    <p className="text-white font-medium">{shipping.fullName}</p>
                    <p>{shipping.address}</p>
                    <p>{shipping.city}, {shipping.state} {shipping.zipCode}</p>
                    <p>{shipping.country}</p>
                    <p className="mt-2">{shipping.email} | {shipping.phone}</p>
                  </div>
                </div>

                {/* Payment Review */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-medium text-gray-300 flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-tech-blue" />
                      Payment Method
                    </h3>
                    <button onClick={() => setStep('payment')} className="text-tech-blue text-xs hover:text-tech-green">
                      Edit
                    </button>
                  </div>
                  <div className="bg-tech-dark rounded-lg p-4 text-sm text-gray-400">
                    <p className="text-white capitalize">{payment.method.replace('_', ' ')}</p>
                    {payment.notes && <p className="mt-1 text-gray-500">Notes: {payment.notes}</p>}
                  </div>
                </div>

                {/* Items Review */}
                <div>
                  <h3 className="text-sm font-medium text-gray-300 mb-3">Order Items</h3>
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div key={item.id} className="flex items-center gap-3 bg-tech-dark rounded-lg p-3">
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-white/5 flex-shrink-0">
                          <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-white text-sm font-medium">{item.model}</p>
                          <p className="text-gray-500 text-xs">Qty: {item.quantity} x ${item.price.toLocaleString()}</p>
                        </div>
                        <p className="text-tech-green font-bold text-sm">
                          ${(item.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {status === 'error' && (
                  <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                    <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                    <p className="text-red-400 text-sm">{error}</p>
                  </div>
                )}

                <button
                  onClick={handlePlaceOrder}
                  disabled={status === 'loading'}
                  className="w-full bg-gradient-to-r from-tech-blue to-tech-green text-tech-dark font-semibold py-3 rounded-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Placing Order...
                    </>
                  ) : (
                    `Place Order ($${getTotalPrice().toLocaleString()})`
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-tech-darker rounded-2xl p-6 border border-white/5 sticky top-24">
              <h2 className="text-lg font-semibold text-white mb-4">Order Summary</h2>
              <div className="space-y-3 mb-4">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 text-sm">
                    <div className="w-10 h-10 rounded-lg overflow-hidden bg-white/5 flex-shrink-0">
                      <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-xs font-medium truncate">{item.model}</p>
                      <p className="text-gray-500 text-xs">x{item.quantity}</p>
                    </div>
                    <p className="text-gray-300 text-xs">${(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-white/10 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Subtotal</span>
                  <span className="text-white">${getTotalPrice().toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Shipping</span>
                  <span className="text-gray-500">Calculated after confirmation</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-white/10">
                  <span className="text-white font-semibold">Total</span>
                  <span className="text-tech-green font-bold text-lg">${getTotalPrice().toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
