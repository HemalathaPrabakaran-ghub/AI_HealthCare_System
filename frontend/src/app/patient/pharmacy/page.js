'use client';
import { useState, useEffect } from 'react';

const CATEGORIES = ['All', 'Pain Relief', 'Antibiotics', 'Vitamins', 'Diabetes', 'Heart', 'Allergy', 'Digestive', 'Skin Care', 'Eye & Ear', 'Asthma', 'Sleep'];

export default function Pharmacy() {
  const [medicines, setMedicines] = useState([]);
  const [loadingMedicines, setLoadingMedicines] = useState(true);
  const [medError, setMedError] = useState(null);

  useEffect(() => {
    const fetchMedicines = async () => {
      try {
        const res = await fetch('/api/pharmacy/inventory');
        const data = await res.json();
        
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Failed to fetch pharmacy inventory');
        }
        
        setMedicines(data.data);
      } catch (e) {
        console.error('Pharmacy fetch error:', e);
        setMedError(e.message);
      } finally {
        setLoadingMedicines(false);
      }
    };
    fetchMedicines();
  }, []);

  const [activeTab, setActiveTab] = useState('shop');
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  
  // Sync'd User Email
  const [userEmail, setUserEmail] = useState('');

  // Cart is now strictly email-specific
  const [cart, setCart] = useState([]);
  
  const [pastOrders, setPastOrders] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('nextgen_orders');
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isPrescriptionModalOpen, setIsPrescriptionModalOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [showThankYou, setShowThankYou] = useState(false);
  const [toast, setToast] = useState('');

  const [deliveryDetails, setDeliveryDetails] = useState({ address: '', pin: '', mobile: '', email: '' });
  const [lastOrder, setLastOrder] = useState(null);

  // Sync Global User Data on Mount & Load Email-Specific Cart
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedEmail = localStorage.getItem('userEmail');
      if (storedEmail) {
        setUserEmail(storedEmail);
        setDeliveryDetails(prev => ({ ...prev, email: storedEmail }));
        
        // CRITICAL: Load only items belonging to this email
        const userSavedCart = localStorage.getItem(`nextgen_cart_${storedEmail}`);
        if (userSavedCart) {
          setCart(JSON.parse(userSavedCart));
        } else {
          setCart([]); // Clear if new user
        }
      }
    }
  }, []);

  // Save Persistence (User-Specific Cart)
  useEffect(() => {
    if (userEmail) {
      localStorage.setItem(`nextgen_cart_${userEmail}`, JSON.stringify(cart));
    }
  }, [cart, userEmail]);

  // Save Persistence (History - still global but filtered in view)
  useEffect(() => {
    localStorage.setItem('nextgen_orders', JSON.stringify(pastOrders));
  }, [pastOrders]);

  const filteredMedicines = medicines.filter(m => 
    (activeCategory === 'All' || m.category === activeCategory) &&
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  const userFilteredInvoices = pastOrders.filter(order => 
     order.details.email.toLowerCase() === userEmail.toLowerCase()
  );

  const addToCart = (med) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === med.id);
      if (existing) {
        return prev.map(item => item.id === med.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...med, qty: 1 }];
    });
    
    setToast(`${med.name} added to bag!`);
    setTimeout(() => setToast(''), 2500);
  };

  const updateQty = (id, delta) => {
    setCart(prev => {
      const updated = prev.map(item => 
        item.id === id ? { ...item, qty: item.qty + delta } : item
      ).filter(item => item.qty > 0);
      return updated;
    });
  };

  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);

  const handlePlaceOrder = () => {
    const orderObj = {
      id: `NXG-${Math.floor(Math.random() * 90000) + 10000}`,
      items: [...cart],
      total: cartTotal,
      details: {...deliveryDetails},
      date: new Date().toLocaleString()
    };

    setLastOrder(orderObj);
    setPastOrders(prev => [orderObj, ...prev]);
    setShowThankYou(true);
    setIsCheckoutOpen(false);
    
    // Clear only this user's cart
    setCart([]);
    if (userEmail) {
      localStorage.removeItem(`nextgen_cart_${userEmail}`);
    }
  };

  const handlePrescriptionClick = () => {
    setIsPrescriptionModalOpen(true);
    setShowThankYou(false);
  };

  const closeModals = () => {
    setIsPrescriptionModalOpen(false);
    setIsCheckoutOpen(false);
    setShowThankYou(false);
    setCheckoutStep(1);
    setDeliveryDetails({ address: '', pin: '', mobile: '', email: userEmail });
  };

  const viewHistoricalInvoice = (order) => {
    setLastOrder(order);
    setShowThankYou(true);
  };

  const handleDownloadInvoice = () => {
    window.print();
  };

  const isDeliveryValid = deliveryDetails.address && deliveryDetails.pin && deliveryDetails.mobile && deliveryDetails.email;

  return (
    <div style={{ paddingBottom: '8rem', maxWidth: '1200px', margin: '0 auto', fontFamily: 'Inter, sans-serif' }}>
      {loadingMedicines && <p>Loading pharmacy inventory...</p>}
      {medError && <p style={{ color: 'red' }}>Error: {medError}</p>}
      
      {/* Toast Notification */}
      {toast && (
        <div style={{ position: 'fixed', top: '1.5rem', left: '50%', transform: 'translateX(-50%)', background: '#1A1A1A', color: 'white', padding: '1rem 3rem', borderRadius: '15px', fontWeight: 900, zIndex: 1000000, boxShadow: '0 10px 40px rgba(0,0,0,0.15)', backdropFilter: 'blur(10px)', animation: 'slideUpToast 0.4s' }}>
          ✅ {toast}
        </div>
      )}

      {/* 👤 Side Cart Drawer (Inset Fix for Scrollbars) */}
      {isCartOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 1000000 }}>
          <div onClick={() => setIsCartOpen(false)} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(8px)', cursor: 'pointer' }} />
          <div style={{ position: 'absolute', right: 0, top: 0, width: '100%', maxWidth: '440px', height: '100%', background: '#FAFBFC', display: 'flex', flexDirection: 'column', padding: '2.5rem', boxShadow: '-20px 0 80px rgba(0,0,0,0.1)', animation: 'slideInRight 0.3s ease-out' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
              <h2 style={{ fontSize: '2rem', fontWeight: 950, color: '#1A1A1A' }}>Your Cart</h2>
              <button onClick={() => setIsCartOpen(false)} style={{ border: 'none', background: '#F1F5F9', borderRadius: '50%', width: '40px', height: '40px', cursor: 'pointer', fontWeight: 900 }}>✕</button>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', paddingRight: '0.5rem' }}>
              {cart.length === 0 ? (
                <div style={{ textAlign: 'center', marginTop: '8rem', opacity: 0.4 }}>
                  <p style={{ fontSize: '4rem' }}>🛒</p>
                  <p style={{ fontWeight: 800, fontSize: '1.2rem' }}>Bag is Empty</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {cart.map(item => (
                    <div key={item.id} style={{ display: 'flex', gap: '1.25rem', alignItems: 'center', padding: '1.25rem', background: '#FFF', borderRadius: '24px', border: '1px solid #EEF2F6' }}>
                      <div style={{ fontSize: '1.8rem', background: '#F8FAFC', width: '60px', height: '60px', borderRadius: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{item.image}</div>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontWeight: 900, fontSize: '1.05rem' }}>{item.name}</p>
                        <p style={{ fontSize: '0.9rem', color: '#49CBA4', fontWeight: 800 }}>{item.currencySymbol || '₹'}{item.price * item.qty}</p>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', background: '#F8FAFC', padding: '0.4rem 0.6rem', borderRadius: '12px' }}>
                        <button onClick={() => updateQty(item.id, -1)} style={{ border: 'none', background: 'none', cursor: 'pointer', fontWeight: 900 }}>−</button>
                        <span style={{ fontWeight: 900, fontSize: '0.95rem' }}>{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)} style={{ border: 'none', background: 'none', cursor: 'pointer', fontWeight: 900 }}>+</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div style={{ borderTop: '2px solid #F1F5F9', paddingTop: '2rem', marginTop: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', alignItems: 'center' }}>
                  <span style={{ color: '#64748B', fontWeight: 800 }}>Total To Pay</span>
                  <span style={{ fontSize: '1.8rem', fontWeight: 950 }}>{cart[0]?.currencySymbol || '₹'}{cartTotal}</span>
                </div>
                <button onClick={() => { setIsCartOpen(false); setIsCheckoutOpen(true); }} style={{ width: '100%', padding: '1.35rem', background: '#1A1A1A', color: 'white', borderRadius: '20px', fontWeight: 950, fontSize: '1.1rem', border: 'none', cursor: 'pointer' }}>Proceed to Checkout</button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 2. Checkout Modal */}
      {isCheckoutOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 11000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div onClick={() => setIsCheckoutOpen(false)} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(12px)' }} />
          <div style={{ position: 'relative', width: '100%', maxWidth: '540px', background: '#FFF', borderRadius: '40px', padding: '3.5rem', boxShadow: '0 40px 100px rgba(0,0,0,0.2)' }}>
            <button onClick={() => setIsCheckoutOpen(false)} style={{ position: 'absolute', right: '1.5rem', top: '1.5rem', border: 'none', background: '#F8FAFC', width: '40px', height: '40px', borderRadius: '50%', cursor: 'pointer', fontWeight: 900 }}>✕</button>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 950, marginBottom: '2.5rem' }}>
              {checkoutStep === 1 ? 'Delivery Details' : checkoutStep === 2 ? 'Select Payment' : 'Scan & Pay'}
            </h2>

            {checkoutStep === 1 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <input type="text" placeholder="Full Address *" value={deliveryDetails.address} onChange={e => setDeliveryDetails({...deliveryDetails, address: e.target.value})} style={{ padding: '1.1rem', borderRadius: '15px', border: '2px solid #F1F5F9', outline: 'none', fontWeight: 700 }} />
                <div style={{ display: 'flex', gap: '0.8rem' }}>
                    <input type="text" placeholder="PIN Code *" value={deliveryDetails.pin} onChange={e => setDeliveryDetails({...deliveryDetails, pin: e.target.value})} style={{ flex: 0.4, padding: '1.1rem', borderRadius: '15px', border: '2px solid #F1F5F9', outline: 'none', fontWeight: 700 }} />
                    <input type="text" placeholder="Mobile Number *" value={deliveryDetails.mobile} onChange={e => setDeliveryDetails({...deliveryDetails, mobile: e.target.value})} style={{ flex: 1, padding: '1.1rem', borderRadius: '15px', border: '2px solid #F1F5F9', outline: 'none', fontWeight: 700 }} />
                </div>
                <input type="email" placeholder="Email Address * (For Invoice)" value={deliveryDetails.email} readOnly style={{ padding: '1.1rem', borderRadius: '15px', border: '2px solid #F1F5F9', outline: 'none', fontWeight: 700, background: '#F8FAFC', cursor: 'not-allowed' }} />
                
                <button 
                  onClick={() => isDeliveryValid && setCheckoutStep(2)} 
                  disabled={!isDeliveryValid}
                  style={{ padding: '1.35rem', background: isDeliveryValid ? '#1A1A1A' : '#CBD5E1', color: 'white', borderRadius: '20px', border: 'none', fontWeight: 950, cursor: isDeliveryValid ? 'pointer' : 'not-allowed', marginTop: '1.5rem' }}
                >
                  Confirm Details
                </button>
              </div>
            )}

            {checkoutStep === 2 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {['UPI', 'COD'].map(m => (
                  <div key={m} onClick={() => setPaymentMethod(m)} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.4rem', borderRadius: '22px', border: '2px solid', borderColor: paymentMethod === m ? '#49CBA4' : '#F1F5F9', background: paymentMethod === m ? '#F0F9F6' : '#FFF', cursor: 'pointer' }}>
                    <div style={{ width: '22px', height: '22px', borderRadius: '50%', border: '2px solid #49CBA4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {paymentMethod === m && <div style={{ width: '12px', height: '12px', background: '#49CBA4', borderRadius: '50%' }} />}
                    </div>
                    <span style={{ fontWeight: 800, fontSize: '1.1rem' }}>{m === 'UPI' ? 'Pay via UPI QR' : 'Cash on Delivery'}</span>
                    <span style={{ marginLeft: 'auto', fontSize: '1.4rem' }}>{m === 'UPI' ? '📱' : '💵'}</span>
                  </div>
                ))}
                
                <div style={{ marginTop: '2rem', borderTop: '2.5px solid #F1F5F9', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                   <div>
                      <p style={{ color: '#64748B', fontWeight: 800 }}>Amount Due</p>
                      <p style={{ fontSize: '2.2rem', fontWeight: 950 }}>{cart[0]?.currencySymbol || '₹'}{cartTotal}</p>
                   </div>
                   <button onClick={() => paymentMethod === 'UPI' ? setCheckoutStep(3) : handlePlaceOrder()} style={{ padding: '1.35rem 3rem', background: '#49CBA4', color: 'white', borderRadius: '20px', border: 'none', fontWeight: 950, cursor: 'pointer' }}>
                     {paymentMethod === 'UPI' ? 'Get QR Code' : 'Place Order'}
                   </button>
                </div>
              </div>
            )}

            {checkoutStep === 3 && (
              <div style={{ textAlign: 'center' }}>
                 <div style={{ background: '#00BAF2', padding: '2rem', borderRadius: '35px', marginBottom: '2.5rem', color: 'white' }}>
                    <p style={{ fontWeight: 900, marginBottom: '2rem', fontSize: '1.3rem' }}>Scan with GPay, PhonePe, Paytm</p>
                    <div style={{ background: 'white', padding: '1.25rem', borderRadius: '25px', display: 'inline-block', boxShadow: '0 15px 35px rgba(0,0,0,0.1)' }}>
                       <img 
                         src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(`upi://pay?pa=7305363216@ptyes&pn=NextGen%20Pharmacy&am=${cartTotal}&cu=INR`)}`} 
                         alt="UPI QR"
                         style={{ width: '200px', height: '200px' }}
                       />
                    </div>
                    <div style={{ marginTop: '2rem' }}>
                      <p style={{ fontWeight: 800, fontSize: '1.1rem' }}>Payable: {cart[0]?.currencySymbol || '₹'}{cartTotal}</p>
                      <p style={{ fontWeight: 800, fontSize: '0.9rem', opacity: 0.8 }}>VPA: 7305363216@ptyes</p>
                    </div>
                 </div>
                 <div style={{ display: 'flex', gap: '1rem' }}>
                    <button onClick={() => setCheckoutStep(2)} style={{ flex: 0.4, padding: '1.2rem', borderRadius: '18px', border: '2px solid #F1F5F9', fontWeight: 900, cursor: 'pointer', color: '#64748B' }}>Back</button>
                    <button onClick={handlePlaceOrder} style={{ flex: 1, padding: '1.2rem', borderRadius: '18px', border: 'none', background: '#1A1A1A', color: 'white', fontWeight: 900, cursor: 'pointer', fontSize: '1.1rem' }}>Confirm Payment</button>
                 </div>
                 <p style={{ marginTop: '1.5rem', color: '#64748B', fontWeight: 700, fontSize: '0.9rem' }}>Scan, Pay, and then click 'Confirm Payment' to generate your invoice.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. Prescription & Success Modal */}
      {(isPrescriptionModalOpen || showThankYou) && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 12000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
          <div onClick={closeModals} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(15px)' }} />
          <div id="print-area" style={{ position: 'relative', width: '100%', maxWidth: '750px', background: '#FFF', borderRadius: '45px', padding: '3.5rem', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 50px 150px rgba(0,0,0,0.3)' }}>
            <button onClick={closeModals} className="no-print" style={{ position: 'absolute', right: '2rem', top: '2rem', border: 'none', background: '#F8FAFC', width: '45px', height: '45px', borderRadius: '50%', cursor: 'pointer', fontWeight: 900 }}>✕</button>
            
            {!showThankYou ? (
              <div className="no-print">
                <h2 style={{ fontSize: '2rem', fontWeight: 950, marginBottom: '2rem' }}>Upload Prescription</h2>
                <div style={{ borderRadius: '30px', overflow: 'hidden', border: '2px solid #F1F5F9' }}>
                  <iframe height='460px' width='100%' frameBorder='0' allowTransparency='true' scrolling='auto' src='https://creatorapp.zohopublic.com/demo1beingclouds/ai-disease-prediction/form-embed/Submit_Prescription/kr60gyJ0Tn4nUDXrZFjWZj899kvha27TYOMYtHtJVdUZwSgp55e8Q7fTUOaOh9RzFnHVJDeZGpVmJP9m0uA1f2KJZ6bza375CmG3'></iframe>
                </div>
                <button onClick={() => setShowThankYou(true)} style={{ marginTop: '2rem', width: '100%', padding: '1.4rem', background: '#1A1A1A', color: 'white', border: 'none', borderRadius: '22px', fontWeight: 950, cursor: 'pointer' }}>Confirm Submission</button>
              </div>
            ) : (
              <div style={{ textAlign: 'center' }}>
                <div className="no-print">
                    <div style={{ width: '100px', height: '100px', background: '#F0FDF4', color: '#49CBA4', borderRadius: '35px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem', fontSize: '3.5rem' }}>🎯</div>
                    <h2 style={{ fontSize: '2.8rem', fontWeight: 950, color: '#1A1A1A', marginBottom: '1rem', letterSpacing: '-1.5px' }}>Official Receipt</h2>
                    <p style={{ color: '#64748B', fontWeight: 800, fontSize: '1.2rem', marginBottom: '2.5rem' }}>Order ID: <b>{lastOrder?.id}</b> · Valid Invoice</p>
                </div>
                
                {/* Detailed Digital Invoice */}
                <div style={{ background: '#FFF', borderRadius: '30px', padding: '2.5rem', textAlign: 'left', marginBottom: '2rem', border: '2px dashed #E2E8F0' }}>
                   <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #1A1A1A', paddingBottom: '1.5rem', marginBottom: '2rem', alignItems: 'center' }}>
                      <div>
                        <h3 style={{ fontSize: '1.4rem', fontWeight: 950 }}>NextGen Pharmacy</h3>
                        <p style={{ color: '#64748B', fontSize: '0.85rem', fontWeight: 700 }}>Medical Hub No. 7, Clinical Heights</p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <p style={{ fontWeight: 900, color: '#49CBA4' }}>PAID</p>
                        <p style={{ color: '#64748B', fontWeight: 750, fontSize: '0.85rem' }}>{lastOrder?.date}</p>
                      </div>
                   </div>
                   
                   <div style={{ marginBottom: '2rem' }}>
                      <p style={{ fontWeight: 900, color: '#64748B', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1rem' }}>Patient Details</p>
                      <p style={{ fontWeight: 800, color: '#1A1A1A' }}>{lastOrder?.details.email}</p>
                      <p style={{ fontWeight: 700, color: '#444' }}>{lastOrder?.details.address}, PIN: {lastOrder?.details.pin}</p>
                      <p style={{ fontWeight: 700, color: '#444' }}>Mob: {lastOrder?.details.mobile}</p>
                   </div>

                   <p style={{ fontWeight: 900, color: '#64748B', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1rem' }}>Prescribed Items</p>
                   <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                      {lastOrder?.items.map(item => (
                        <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                           <span style={{ fontWeight: 800 }}>{item.qty}x {item.name} ({item.dosage})</span>
                           <span style={{ fontWeight: 950 }}>{item.currencySymbol || '₹'}{item.price * item.qty}</span>
                        </div>
                      ))}
                   </div>
                   
                   <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '2px solid #1A1A1A', paddingTop: '1.5rem', marginTop: '1.5rem' }}>
                      <span style={{ fontSize: '1.4rem', fontWeight: 950 }}>Grand Total</span>
                      <span style={{ fontSize: '2rem', fontWeight: 950, color: '#1A1A1A' }}>{lastOrder?.items[0]?.currencySymbol || '₹'}{lastOrder?.total}</span>
                   </div>
                </div>

                <div className="no-print" style={{ display: 'flex', gap: '1rem' }}>
                    <button 
                      onClick={handleDownloadInvoice} 
                      style={{ flex: 1, padding: '1.5rem', background: '#1A1A1A', color: 'white', borderRadius: '24px', border: 'none', fontWeight: 950, fontSize: '1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
                    >
                      <span>📥</span> Save Invoice
                    </button>
                    <button 
                      onClick={closeModals} 
                      style={{ flex: 0.5, padding: '1.5rem', background: '#F1F5F9', color: '#1A1A1A', borderRadius: '24px', border: 'none', fontWeight: 950, fontSize: '1.1rem', cursor: 'pointer' }}
                    >
                      Done
                    </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main Header */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem', marginTop: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '4rem', fontWeight: 950, color: '#1A1A1A', letterSpacing: '-3px', lineHeight: 1 }}>NextGen<br/><span style={{ color: '#49CBA4' }}>Pharmacy</span></h1>
          <p style={{ color: '#64748B', fontWeight: 800, fontSize: '1.4rem', marginTop: '0.75rem' }}>Digital era clinical supplies.</p>
        </div>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
           <button onClick={() => setIsCartOpen(true)} style={{ position: 'relative', width: '75px', height: '75px', background: '#1A1A1A', border: 'none', borderRadius: '25px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
            <span style={{ fontSize: '2.2rem' }}>🛒</span>
            {cartCount > 0 && <span style={{ position: 'absolute', top: '-10px', right: '-10px', background: '#49CBA4', color: 'white', minWidth: '32px', height: '32px', borderRadius: '12px', fontWeight: 950, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '4px solid #FFF' }}>{cartCount}</span>}
          </button>
        </div>
      </header>

      {/* Tab Switcher */}
      <div style={{ display: 'flex', background: '#F1F5F9', padding: '0.5rem', borderRadius: '22px', marginBottom: '4rem', width: 'fit-content' }}>
        <button 
          onClick={() => setActiveTab('shop')} 
          style={{ padding: '1rem 2.5rem', borderRadius: '18px', border: 'none', fontWeight: 950, fontSize: '1.1rem', cursor: 'pointer', background: activeTab === 'shop' ? '#FFF' : 'transparent', color: activeTab === 'shop' ? '#1A1A1A' : '#64748B', boxShadow: activeTab === 'shop' ? '0 10px 25px rgba(0,0,0,0.05)' : 'none', transition: 'all 0.3s' }}
        >
          Medicines Shop
        </button>
        <button 
          onClick={() => setActiveTab('vault')} 
          style={{ padding: '1rem 2.5rem', borderRadius: '18px', border: 'none', fontWeight: 950, fontSize: '1.1rem', cursor: 'pointer', background: activeTab === 'vault' ? '#FFF' : 'transparent', color: activeTab === 'vault' ? '#1A1A1A' : '#64748B', boxShadow: activeTab === 'vault' ? '0 10px 25px rgba(0,0,0,0.05)' : 'none', transition: 'all 0.3s' }}
        >
          Invoice Vault
        </button>
      </div>

      {/* SHOP VIEW */}
      {activeTab === 'shop' && (
        <div className="no-print">
            {/* Categories & Search */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem', gap: '2rem', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', gap: '0.8rem', overflowX: 'auto', paddingBottom: '0.5rem', scrollbarWidth: 'none' }}>
                    {CATEGORIES.map(cat => (
                        <button key={cat} onClick={() => setActiveCategory(cat)} style={{ padding: '0.85rem 1.8rem', borderRadius: '18px', border: 'none', fontWeight: 950, fontSize: '1rem', cursor: 'pointer', background: activeCategory === cat ? '#1A1A1A' : '#FFF', color: activeCategory === cat ? '#FFF' : '#64748B', border: '2.5px solid', borderColor: activeCategory === cat ? '#1A1A1A' : '#F1F5F9', whiteSpace: 'nowrap' }}>{cat}</button>
                    ))}
                </div>
                <div style={{ position: 'relative' }}>
                    <input type="text" placeholder="Search medicines..." value={search} onChange={e => setSearch(e.target.value)} style={{ padding: '1.1rem 1.1rem 1.1rem 3.5rem', borderRadius: '22px', border: '2.5px solid #F1F5F9', outline: 'none', width: '300px', fontWeight: 800, fontSize: '1rem' }} />
                    <span style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', fontSize: '1.3rem', opacity: 0.3 }}>🔍</span>
                </div>
            </div>

            {/* Rx Banner */}
            <div style={{ background: 'linear-gradient(135deg, #1A1A1A, #2D3748)', borderRadius: '45px', padding: '4rem', marginBottom: '5rem', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 40px 80px rgba(0,0,0,0.1)' }}>
                <div style={{ maxWidth: '600px' }}>
                <h2 style={{ fontSize: '3rem', fontWeight: 950, marginBottom: '1.5rem', letterSpacing: '-2px', color: '#FFFFFF' }}>Prescription Refills</h2>
                <p style={{ opacity: 0.9, fontSize: '1.3rem', fontWeight: 750, lineHeight: 1.5, color: '#FFFFFF' }}>Securely upload documents for specialized medical supplies.</p>
                <button onClick={handlePrescriptionClick} style={{ marginTop: '2.5rem', padding: '1.3rem 3rem', background: '#49CBA4', color: '#1A1A1A', borderRadius: '18px', border: 'none', fontWeight: 950, fontSize: '1.1rem', cursor: 'pointer' }}>Begin Upload</button>
                </div>
                <div style={{ fontSize: '15rem', opacity: 0.05 }}>📋</div>
            </div>

            {/* Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '2rem' }}>
                {filteredMedicines.length === 0 ? (
                  <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem', color: '#64748B', fontWeight: 700 }}>
                    <p style={{ fontSize: '3rem' }}>🔍</p>
                    <p>No medicines found matching your criteria.</p>
                  </div>
                ) : (
                  filteredMedicines.map(med => (
                    <div key={med.id} style={{ background: 'white', padding: '1.5rem', borderRadius: '32px', border: '1.5px solid #EEF2F6', position: 'relative', display: 'flex', flexDirection: 'column', transition: 'transform 0.3s', ':hover': { transform: 'translateY(-5px)' } }}>
                        {med.prescription && <span style={{ position: 'absolute', top: '1.2rem', right: '1.2rem', background: '#FFF1F2', color: '#E11D48', padding: '0.4rem 0.8rem', borderRadius: '10px', fontSize: '0.75rem', fontWeight: 950 }}>Rx</span>}
                        <div style={{ height: '110px', background: '#F8FAFC', borderRadius: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3.5rem', marginBottom: '1.2rem' }}>{med.image}</div>
                        <h3 style={{ fontSize: '1.3rem', fontWeight: 950, color: '#1A1A1A', marginBottom: '0.2rem' }}>{med.name}</h3>
                        <p style={{ color: '#64748B', fontSize: '0.85rem', fontWeight: 750, marginBottom: '1.5rem' }}>{med.dosage} • {med.category}</p>
                        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '1.5rem', fontWeight: 950 }}>{med.currencySymbol || '₹'}{med.price}</span>
                        <button onClick={() => addToCart(med)} style={{ width: '48px', height: '48px', borderRadius: '16px', border: 'none', background: '#1A1A1A', color: 'white', fontSize: '1.5rem', fontWeight: 950, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</button>
                        </div>
                    </div>
                  ))
                )}
            </div>
        </div>
      )}

      {/* VAULT VIEW */}
      {activeTab === 'vault' && (
        <div className="no-print">
           <h2 style={{ fontSize: '3rem', fontWeight: 950, color: '#1A1A1A', marginBottom: '3rem', letterSpacing: '-2px' }}>Your Invoice Vault</h2>
           {userFilteredInvoices.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '8rem 2rem', background: '#F8FAFC', borderRadius: '40px', border: '2px dashed #E2E8F0' }}>
                    <p style={{ fontSize: '5rem', marginBottom: '1.5rem' }}>📂</p>
                    <h3 style={{ fontSize: '1.8rem', fontWeight: 950, color: '#1A1A1A' }}>No Invoices Yet</h3>
                    <p style={{ color: '#64748B', fontWeight: 750, fontSize: '1.1rem', marginTop: '0.5rem' }}>Your clinical receipts for <b>{userEmail}</b> will appear here after your first purchase.</p>
                    <button onClick={() => setActiveTab('shop')} style={{ marginTop: '2.5rem', padding: '1.2rem 3rem', background: '#1A1A1A', color: 'white', border: 'none', borderRadius: '18px', fontWeight: 950, cursor: 'pointer' }}>Go to Shop</button>
                </div>
           ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '2rem' }}>
                    {userFilteredInvoices.map(order => (
                        <div key={order.id} style={{ background: '#FFF', padding: '2.5rem', borderRadius: '38px', border: '2px solid #F1F5F9', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'all 0.3s', boxShadow: '0 10px 30px rgba(0,0,0,0.02)' }}>
                        <div>
                            <p style={{ fontWeight: 950, fontSize: '1.3rem', color: '#1A1A1A' }}>{order.id}</p>
                            <p style={{ color: '#64748B', fontWeight: 750, fontSize: '0.95rem', marginTop: '4px' }}>{order.date}</p>
                            <p style={{ color: '#49CBA4', fontWeight: 950, marginTop: '12px', fontSize: '1.1rem' }}>{order.items[0]?.currencySymbol || '₹'}{order.total}</p>
                        </div>
                        <button onClick={() => viewHistoricalInvoice(order)} style={{ padding: '0.9rem 1.6rem', borderRadius: '16px', border: 'none', background: '#F1F5F9', color: '#1A1A1A', fontWeight: 950, cursor: 'pointer', transition: 'all 0.2s' }}>View Receipt</button>
                        </div>
                    ))}
                </div>
           )}
        </div>
      )}

      <style jsx global>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        @keyframes slideUpToast {
          from { transform: translate(-50%, -100px); opacity: 0; }
          to { transform: translate(-50%, 0); opacity: 1; }
        }
        @media print {
          body * { visibility: hidden; }
          #print-area, #print-area * { visibility: visible; }
          #print-area { position: fixed; left: 0; top: 0; width: 100%; border: none !important; border-radius: 0 !important; box-shadow: none !important; margin: 0; padding: 2rem; background: white; }
          .no-print { display: none !important; }
        }
      `}</style>
    </div>
  );
}
