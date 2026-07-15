import { useState } from "react";
import { CartItem, Product } from "../types";
import { Trash2, ShoppingBag, ArrowRight, Heart, Sparkles, MessageCircle, AlertCircle, ShoppingCart } from "lucide-react";

interface CartWishlistProps {
  cart: CartItem[];
  wishlist: Product[];
  onUpdateQuantity: (id: number, delta: number) => void;
  onRemoveFromCart: (id: number) => void;
  onRemoveFromWishlist: (id: number) => void;
  onMoveToCart: (product: Product) => void;
  onClearCart: () => void;
  studentName: string;
}

export default function CartWishlist({
  cart,
  wishlist,
  onUpdateQuantity,
  onRemoveFromCart,
  onRemoveFromWishlist,
  onMoveToCart,
  onClearCart,
  studentName,
}: CartWishlistProps) {
  const [activeTab, setActiveTab] = useState<"cart" | "wishlist">("cart");
  const [checkoutStep, setCheckoutStep] = useState<"none" | "success">("none");
  const [selectedPayment, setSelectedPayment] = useState<string>("cod");

  // Calculations
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  
  const getThriftPrice = (product: Product) => {
    return Math.round(product.price * (1 - product.discountPercentage / 100));
  };

  const subtotal = cart.reduce((acc, item) => {
    return acc + getThriftPrice(item.product) * item.quantity;
  }, 0);

  const adminFee = subtotal > 0 ? 1 : 0; // Simulated campus market platform fee
  const grandTotal = subtotal + adminFee;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setCheckoutStep("success");
  };

  const handleResetCheckout = () => {
    onClearCart();
    setCheckoutStep("none");
  };

  return (
    <div id="cart-wishlist-container" className="space-y-4">
      
      {/* Tab Selector */}
      <div className="flex border-b border-pink-100">
        <button
          onClick={() => {
            setActiveTab("cart");
            setCheckoutStep("none");
          }}
          className={`flex-1 pb-3 text-sm font-bold tracking-wide transition-all border-b-2 flex items-center justify-center gap-1.5 ${
            activeTab === "cart"
              ? "border-pink-500 text-pink-600"
              : "border-transparent text-gray-400 hover:text-gray-600"
          }`}
        >
          <ShoppingCart size={15} />
          Keranjang Belanja
          {totalItems > 0 && (
            <span className="bg-pink-500 text-white font-mono text-[9px] font-bold px-1.5 py-0.2 rounded-full">
              {totalItems}
            </span>
          )}
        </button>
        <button
          onClick={() => {
            setActiveTab("wishlist");
            setCheckoutStep("none");
          }}
          className={`flex-1 pb-3 text-sm font-bold tracking-wide transition-all border-b-2 flex items-center justify-center gap-1.5 ${
            activeTab === "wishlist"
              ? "border-pink-500 text-pink-600"
              : "border-transparent text-gray-400 hover:text-gray-600"
          }`}
        >
          <Heart size={14} />
          Wishlist Ku
          {wishlist.length > 0 && (
            <span className="bg-pink-400 text-white font-mono text-[9px] font-bold px-1.5 py-0.2 rounded-full">
              {wishlist.length}
            </span>
          )}
        </button>
      </div>

      {/* CHECKOUT SUCCESS SCREEN */}
      {checkoutStep === "success" && activeTab === "cart" && (
        <div id="checkout-success-pane" className="bg-white rounded-3xl border border-pink-100 p-6 shadow-xl text-center space-y-4 animate-fade-in">
          <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto border border-emerald-100">
            <Sparkles size={32} className="animate-bounce" />
          </div>
          <div>
            <h3 className="font-display font-extrabold text-lg text-gray-800">
              Pemesanan Berhasil Terdaftar!
            </h3>
            <p className="text-xs text-gray-500 mt-1 px-4 leading-relaxed font-medium">
              Sistem KampusMarket telah mengamankan barang Anda. Karena ini merupakan marketplace internal kampus UIR, Anda dapat melakukan **Cash On Delivery (COD)** di lingkungan kampus.
            </p>
          </div>

          <div className="bg-pink-50/40 border border-pink-100 p-4 rounded-2xl text-left space-y-2 text-xs text-gray-600 font-medium">
            <p className="font-bold text-pink-700 uppercase tracking-wide text-[10px]">Langkah COD Kampus UIR:</p>
            <ol className="list-decimal list-inside space-y-1 text-gray-600">
              <li>Hubungi penjual yang tertera di rincian produk.</li>
              <li>Tentukan lokasi COD di lingkungan UIR (contoh: Lab Teknik Informatika atau Kantin Teknik).</li>
              <li>Periksa kondisi barang bekas secara detail sebelum membayar.</li>
              <li>Lakukan pembayaran tunai atau transfer langsung ke penjual.</li>
            </ol>
          </div>

          <div className="pt-2">
            <button
              onClick={handleResetCheckout}
              className="w-full py-3 bg-pink-500 hover:bg-pink-600 text-white rounded-xl text-xs font-bold tracking-wide transition-all shadow"
            >
              Kembali Belanja di KampusMarket
            </button>
          </div>
        </div>
      )}

      {/* SHOPPING CART TAB CONTENT */}
      {activeTab === "cart" && checkoutStep === "none" && (
        <div id="cart-tab-content" className="space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16 px-4 bg-white rounded-2xl border border-pink-50/50 flex flex-col items-center justify-center">
              <div className="w-14 h-14 bg-pink-50 text-pink-300 rounded-full flex items-center justify-center mb-3">
                <ShoppingBag size={24} />
              </div>
              <p className="text-xs font-bold text-gray-500">Keranjang Belanja Kosong</p>
              <p className="text-[10px] text-gray-400 mt-1 max-w-xs mx-auto">
                Silakan cari barang bekas berkualitas di Katalog Produk KampusMarket dan tambahkan ke keranjang Anda!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Cart Items List */}
              <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1">
                {cart.map((item) => {
                  const itemPrice = getThriftPrice(item.product);
                  return (
                    <div
                      key={item.product.id}
                      className="p-3 bg-white rounded-2xl border border-pink-100/50 flex gap-3 items-center"
                    >
                      {/* Thumbnail */}
                      <div className="w-12 h-12 bg-pink-50/20 rounded-xl overflow-hidden shrink-0 flex items-center justify-center">
                        <img
                          src={item.product.thumbnail}
                          alt={item.product.title}
                          referrerPolicy="no-referrer"
                          className="object-contain w-full h-full p-0.5"
                        />
                      </div>

                      {/* Title & Seller info */}
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-gray-800 truncate">
                          {item.product.title}
                        </h4>
                        <p className="text-[9px] text-gray-400 font-medium truncate">
                          Seller: {item.product.sellerName} • 📍 {item.product.location?.split(" (")[0]}
                        </p>
                        <p className="text-[10px] font-mono font-bold text-pink-600 mt-0.5">
                          ${itemPrice} <span className="text-gray-400 font-normal text-[9px]">x {item.quantity}</span>
                        </p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, -1)}
                          className="w-5 h-5 bg-pink-50 hover:bg-pink-100 text-pink-600 font-bold rounded-md flex items-center justify-center text-xs active:scale-90 transition-all"
                        >
                          -
                        </button>
                        <span className="text-xs font-bold font-mono w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, 1)}
                          className="w-5 h-5 bg-pink-50 hover:bg-pink-100 text-pink-600 font-bold rounded-md flex items-center justify-center text-xs active:scale-90 transition-all"
                        >
                          +
                        </button>
                      </div>

                      {/* Delete */}
                      <button
                        onClick={() => onRemoveFromCart(item.product.id)}
                        className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg active:scale-95 transition-all"
                        title="Hapus"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Transaction Summary Card */}
              <div className="bg-white rounded-3xl border border-pink-100 p-5 space-y-4 shadow-sm">
                <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wide">Ringkasan Pembayaran</h4>
                <div className="space-y-2 text-xs text-gray-600 font-medium">
                  <div className="flex justify-between">
                    <span>Subtotal Produk</span>
                    <span className="font-mono font-bold">${subtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="flex items-center gap-1">
                      Biaya Aplikasi Mahasiswa
                      <AlertCircle size={11} className="text-pink-400" title="Biaya admin pengembangan server" />
                    </span>
                    <span className="font-mono font-bold">${adminFee}</span>
                  </div>
                  <div className="border-t border-pink-50 pt-2 flex justify-between text-sm font-bold text-gray-800">
                    <span>Total Pembayaran</span>
                    <span className="font-mono text-pink-600">${grandTotal}</span>
                  </div>
                </div>

                {/* Simulated Payment Selector */}
                <div className="space-y-1 pt-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Pilihan Pembayaran COD</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setSelectedPayment("cod")}
                      className={`px-3 py-2 text-[10px] font-bold rounded-xl border text-center transition-all ${
                        selectedPayment === "cod"
                          ? "bg-pink-50 border-pink-400 text-pink-700 shadow-sm"
                          : "bg-white border-pink-100 text-gray-500 hover:bg-pink-50/20"
                      }`}
                    >
                      Cash On Delivery (COD)
                    </button>
                    <button
                      onClick={() => setSelectedPayment("tf")}
                      className={`px-3 py-2 text-[10px] font-bold rounded-xl border text-center transition-all ${
                        selectedPayment === "tf"
                          ? "bg-pink-50 border-pink-400 text-pink-700 shadow-sm"
                          : "bg-white border-pink-100 text-gray-500 hover:bg-pink-50/20"
                      }`}
                    >
                      BCA / QRIS Mahasiswa
                    </button>
                  </div>
                </div>

                {/* Checkout CTA */}
                <button
                  onClick={handleCheckout}
                  className="w-full mt-2 py-3.5 px-4 bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white rounded-xl text-xs font-bold tracking-wider uppercase active:scale-95 transition-all shadow-md flex items-center justify-center gap-1.5"
                >
                  Proses Order COD Kampus <ArrowRight size={13} />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* WISHLIST TAB CONTENT */}
      {activeTab === "wishlist" && (
        <div id="wishlist-tab-content" className="space-y-3">
          {wishlist.length === 0 ? (
            <div className="text-center py-16 px-4 bg-white rounded-2xl border border-pink-50/50 flex flex-col items-center justify-center">
              <div className="w-14 h-14 bg-pink-50 text-pink-300 rounded-full flex items-center justify-center mb-3">
                <Heart size={24} />
              </div>
              <p className="text-xs font-bold text-gray-500">Wishlist Kosong</p>
              <p className="text-[10px] text-gray-400 mt-1 max-w-xs mx-auto">
                Barang bekas favorit yang Anda simpan akan muncul di sini. Tambahkan dari katalog utama!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3">
              {wishlist.map((product) => {
                const price = getThriftPrice(product);
                return (
                  <div
                    key={product.id}
                    className="p-3 bg-white rounded-2xl border border-pink-100/50 flex gap-3 items-center justify-between"
                  >
                    {/* Image and metadata */}
                    <div className="flex gap-3 items-center min-w-0 flex-1">
                      <div className="w-12 h-12 bg-pink-50/20 rounded-xl overflow-hidden shrink-0 flex items-center justify-center">
                        <img
                          src={product.thumbnail}
                          alt={product.title}
                          referrerPolicy="no-referrer"
                          className="object-contain w-full h-full p-0.5"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-xs font-bold text-gray-800 truncate">
                          {product.title}
                        </h4>
                        <p className="text-[9px] text-pink-500 font-bold uppercase tracking-wider">
                          Kondisi: {product.condition}
                        </p>
                        <p className="text-[10px] font-mono font-bold text-pink-600 mt-0.5">
                          ${price}
                        </p>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onMoveToCart(product)}
                        className="py-1.5 px-2.5 bg-pink-500 hover:bg-pink-600 text-white rounded-lg text-[10px] font-bold tracking-wide active:scale-95 transition-all flex items-center gap-1 shadow-sm"
                      >
                        + Keranjang
                      </button>
                      <button
                        onClick={() => onRemoveFromWishlist(product.id)}
                        className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg active:scale-95 transition-all"
                        title="Hapus dari Wishlist"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

    </div>
  );
}
