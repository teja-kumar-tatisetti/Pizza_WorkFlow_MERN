import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiUser, FiPhone, FiMapPin, FiCreditCard } from 'react-icons/fi';
import useCart from '../hooks/useCart';
import useAuth from '../hooks/useAuth';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { formatPrice } from '../utils/formatPrice';
import { paymentService } from '../services/paymentService';
import { orderService } from '../services/orderService';
import toast from 'react-hot-toast';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { cartItems, subtotal, discount, tax, deliveryFee, totalAmount, coupon, clearCart } = useCart();

  const [address, setAddress] = useState({
    fullName: user?.name || '',
    mobile: user?.phone || '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!address.fullName.trim()) errs.fullName = 'Name is required';
    if (!address.mobile.trim()) errs.mobile = 'Mobile number is required';
    else if (!/^[6-9]\d{9}$/.test(address.mobile)) errs.mobile = 'Invalid mobile number';
    if (!address.address.trim()) errs.address = 'Address is required';
    if (!address.city.trim()) errs.city = 'City is required';
    if (!address.state.trim()) errs.state = 'State is required';
    if (!address.postalCode.trim()) errs.postalCode = 'Postal code is required';
    else if (!/^\d{6}$/.test(address.postalCode)) errs.postalCode = 'Invalid postal code';
    return errs;
  };

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) { resolve(true); return; }
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePlaceOrder = async () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    if (cartItems.length === 0) { toast.error('Your cart is empty'); return; }

    setLoading(true);
    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) { toast.error('Payment gateway failed to load. Try again.'); setLoading(false); return; }

      // Create Razorpay order
      const { data: rzpData } = await paymentService.createOrder(totalAmount);

      const options = {
        key: rzpData.data.keyId,
        amount: rzpData.data.amount,
        currency: rzpData.data.currency,
        name: 'PizzaHub',
        description: `Order for ${cartItems.length} item(s)`,
        image: '🍕',
        order_id: rzpData.data.orderId,
        handler: async (response) => {
          try {
            // Verify payment
            await paymentService.verifyPayment({
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
              amount: totalAmount,
            });

            // Create order in DB
            const orderItems = cartItems.map((item) => ({
              pizza: item.pizzaId !== 'custom' ? item.pizzaId : undefined,
              name: item.name,
              image: item.image,
              quantity: item.quantity,
              price: item.price,
              customization: item.customization,
            }));

            const { data: orderData } = await orderService.create({
              items: orderItems,
              deliveryAddress: address,
              subtotal,
              discount,
              tax,
              deliveryFee,
              totalAmount,
              paymentId: response.razorpay_payment_id,
              coupon: coupon?.couponId,
            });

            clearCart();
            toast.success('Order placed successfully! 🍕');
            navigate(`/order-success/${orderData.data._id}`);
          } catch (err) {
            toast.error('Payment verified but order creation failed. Contact support.');
          }
        },
        prefill: {
          name: address.fullName,
          contact: address.mobile,
          email: user?.email || '',
        },
        theme: { color: '#FF6B00' },
        modal: {
          ondismiss: () => { setLoading(false); toast.error('Payment cancelled'); },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', () => { toast.error('Payment failed. Please try again.'); setLoading(false); });
      rzp.open();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Checkout failed. Try again.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark pt-24 pb-16">
      <div className="max-w-7xl mx-auto section-padding">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-display font-black text-white mb-2">
            <span className="gradient-text">Checkout</span>
          </h1>
          <p className="text-gray-400 mb-8">Complete your order details below</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Address Form */}
          <div className="lg:col-span-2">
            <div className="bg-card rounded-2xl p-6 border border-white/5">
              <h2 className="text-white font-bold text-xl mb-6 flex items-center gap-2">
                <FiMapPin className="text-primary" /> Delivery Address
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input label="Full Name" placeholder="John Doe" icon={FiUser}
                  value={address.fullName} onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                  error={errors.fullName} required />
                <Input label="Mobile Number" placeholder="9876543210" icon={FiPhone}
                  value={address.mobile} onChange={(e) => setAddress({ ...address, mobile: e.target.value })}
                  error={errors.mobile} required />
                <div className="sm:col-span-2">
                  <Input label="Street Address" placeholder="House/Flat No., Street, Area" icon={FiMapPin}
                    value={address.address} onChange={(e) => setAddress({ ...address, address: e.target.value })}
                    error={errors.address} required />
                </div>
                <Input label="City" placeholder="Mumbai"
                  value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  error={errors.city} required />
                <Input label="State" placeholder="Maharashtra"
                  value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })}
                  error={errors.state} required />
                <Input label="Postal Code" placeholder="400001"
                  value={address.postalCode} onChange={(e) => setAddress({ ...address, postalCode: e.target.value })}
                  error={errors.postalCode} required />
              </div>
            </div>

            {/* Payment Info */}
            <div className="bg-card rounded-2xl p-6 border border-white/5 mt-5">
              <h2 className="text-white font-bold text-xl mb-4 flex items-center gap-2">
                <FiCreditCard className="text-primary" /> Payment
              </h2>
              <div className="flex items-center gap-4 bg-surface rounded-xl p-4 border border-white/5">
                <div className="text-3xl">💳</div>
                <div>
                  <p className="text-white font-semibold">Razorpay — Secure Checkout</p>
                  <p className="text-gray-400 text-sm">UPI, Cards, NetBanking & Wallets accepted</p>
                </div>
                <div className="ml-auto flex gap-2">
                  {['UPI', 'VISA', 'MC'].map((m) => (
                    <span key={m} className="text-xs bg-white/10 text-gray-300 px-2 py-1 rounded-md">{m}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-card rounded-2xl p-6 border border-white/5 sticky top-24">
              <h2 className="text-white font-bold text-xl mb-5">Order Summary</h2>
              <div className="space-y-3 mb-5 max-h-52 overflow-y-auto">
                {cartItems.map((item) => (
                  <div key={item.cartId} className="flex gap-3">
                    <img src={item.image} alt={item.name}
                      className="w-12 h-12 rounded-xl object-cover"
                      onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=100&q=80'; }} />
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium truncate">{item.name}</p>
                      <p className="text-gray-500 text-xs">×{item.quantity}</p>
                    </div>
                    <span className="text-white text-sm font-semibold shrink-0">
                      {formatPrice((item.price + (item.customization?.extraPrice || 0)) * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="space-y-2 text-sm border-t border-white/10 pt-4">
                <div className="flex justify-between text-gray-400"><span>Subtotal</span><span className="text-white">{formatPrice(subtotal)}</span></div>
                {discount > 0 && <div className="flex justify-between text-green-400"><span>Discount</span><span>−{formatPrice(discount)}</span></div>}
                <div className="flex justify-between text-gray-400"><span>Tax</span><span className="text-white">{formatPrice(tax)}</span></div>
                <div className="flex justify-between text-gray-400"><span>Delivery</span><span className={deliveryFee === 0 ? 'text-green-400' : 'text-white'}>{deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee)}</span></div>
                <div className="flex justify-between text-white font-black text-xl pt-2 border-t border-white/10">
                  <span>Total</span><span className="text-primary">{formatPrice(totalAmount)}</span>
                </div>
              </div>
              <Button onClick={handlePlaceOrder} loading={loading} fullWidth size="lg" className="mt-5">
                <FiCreditCard size={18} />
                Pay {formatPrice(totalAmount)}
              </Button>
              <p className="text-center text-gray-500 text-xs mt-3">🔒 256-bit SSL encrypted payment</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
