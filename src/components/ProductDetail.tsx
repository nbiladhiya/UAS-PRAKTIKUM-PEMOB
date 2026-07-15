import { useState } from "react";
import { Product } from "../types";
import { ArrowLeft, MessageSquare, ShieldCheck, MapPin, Sparkles, ShoppingCart, User, Heart, Star, Check } from "lucide-react";

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product) => void;
  onAddToWishlist: (product: Product) => void;
}

export default function ProductDetail({ product, onBack, onAddToCart, onAddToWishlist }: ProductDetailProps) {
  const [activeImage, setActiveImage] = useState<string>(product.thumbnail);
  const [copiedLink, setCopiedLink] = useState(false);
  const thriftPrice = Math.round(product.price * (1 - product.discountPercentage / 100));

  // Pre-filled WhatsApp draft text for bargaining second-hand items
  const generateWhatsAppLink = () => {
    const text = `Halo, Kak ${product.sellerName}! Saya tertarik dengan barang bekas "${product.title}" (${product.condition}) seharga $${thriftPrice} yang Kakak posting di KampusMarket UIR. Apakah barangnya masih ada? Bisa COD di ${product.location?.split(" (")[0]}? Terima kasih!`;
    return `https://wa.me/${product.sellerContact}?text=${encodeURIComponent(text)}`;
  };

  const handleShare = () => {
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div id="product-detail-panel" className="space-y-5 animate-fade-in pb-8">
      {/* Back Button and Header */}
      <div className="flex justify-between items-center bg-white py-1">
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-xs font-bold text-pink-500 hover:text-pink-600 active:scale-95 transition-all bg-pink-50 px-3 py-1.5 rounded-xl border border-pink-100"
        >
          <ArrowLeft size={14} /> Kembali
        </button>
        <span className="text-[10px] font-mono text-gray-400">
          SKU: {product.id}00-UIR
        </span>
      </div>

      {/* Main Image Gallery Card */}
      <div className="bg-white rounded-3xl border border-pink-100/50 p-4 shadow-sm space-y-4">
        {/* Main large image */}
        <div className="w-full aspect-video bg-pink-50/10 rounded-2xl overflow-hidden flex items-center justify-center relative border border-pink-100/20">
          <img
            src={activeImage}
            alt={product.title}
            referrerPolicy="no-referrer"
            className="max-h-full max-w-full object-contain p-2"
          />
          <span className={`absolute top-3 left-3 px-2 py-0.5 rounded-lg text-[10px] font-bold border shadow-sm ${
            product.condition === "Sangat Baik" 
              ? "bg-teal-50 text-teal-600 border-teal-100" 
              : product.condition === "Baik"
              ? "bg-blue-50 text-blue-600 border-blue-100"
              : "bg-amber-50 text-amber-600 border-amber-100"
          }`}>
            Kondisi: {product.condition}
          </span>
        </div>

        {/* Thumbnail gallery list (mimicking lists) */}
        {product.images && product.images.length > 0 && (
          <div className="flex gap-2 overflow-x-auto pb-1">
            {/* Always put thumbnail as first choice */}
            <button
              onClick={() => setActiveImage(product.thumbnail)}
              className={`w-14 h-14 rounded-lg overflow-hidden border-2 flex items-center justify-center bg-pink-50/20 shrink-0 ${
                activeImage === product.thumbnail ? "border-pink-500 bg-white" : "border-pink-100 hover:border-pink-300"
              }`}
            >
              <img src={product.thumbnail} alt="Thumbnail" referrerPolicy="no-referrer" className="object-contain w-full h-full p-0.5" />
            </button>
            {product.images.slice(0, 4).map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(img)}
                className={`w-14 h-14 rounded-lg overflow-hidden border-2 flex items-center justify-center bg-pink-50/20 shrink-0 ${
                  activeImage === img ? "border-pink-500 bg-white" : "border-pink-100 hover:border-pink-300"
                }`}
              >
                <img src={img} alt={`Slide ${idx + 1}`} referrerPolicy="no-referrer" className="object-contain w-full h-full p-0.5" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Product Title and Pricing */}
      <div className="bg-white rounded-3xl border border-pink-100/50 p-6 shadow-sm space-y-4">
        <div className="space-y-1">
          <div className="flex justify-between items-start gap-2">
            <span className="px-2.5 py-0.5 bg-pink-50 text-pink-600 text-[10px] font-extrabold rounded-full uppercase border border-pink-100/60">
              {product.category}
            </span>
            <div className="flex items-center gap-1 text-xs font-bold text-amber-500 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-full">
              <Star size={12} className="fill-amber-400 text-amber-400" />
              <span>{product.rating}</span>
            </div>
          </div>
          <h2 className="font-display font-bold text-lg text-gray-800 leading-tight">
            {product.title}
          </h2>
          {product.brand && (
            <p className="text-xs text-gray-400">
              Brand: <span className="font-semibold text-gray-600">{product.brand}</span>
            </p>
          )}
        </div>

        {/* Price Card */}
        <div className="bg-gradient-to-r from-pink-50/50 to-rose-50/30 p-4 rounded-2xl border border-pink-100/40 flex justify-between items-center">
          <div>
            <p className="text-[10px] text-gray-400 uppercase font-extrabold tracking-wider">Harga Secondhand (UAS)</p>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="font-mono text-xl font-extrabold text-pink-600">
                ${thriftPrice}
              </span>
              {product.discountPercentage > 0 && (
                <span className="font-mono text-xs text-gray-400 line-through">
                  ${product.price}
                </span>
              )}
              <span className="text-[10px] text-teal-600 font-bold bg-teal-50 border border-teal-100 px-1.5 py-0.2 rounded-md">
                Hemat {Math.round(product.discountPercentage)}%
              </span>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[9px] font-bold text-gray-400 block uppercase">Stok Sedia</span>
            <span className="text-xs font-bold font-mono text-gray-700">{product.stock} pcs</span>
          </div>
        </div>

        {/* Product Seller details */}
        <div className="p-4 rounded-2xl bg-white border border-pink-100/50 flex gap-3 items-center">
          <div className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center border border-pink-200">
            <User className="text-pink-500" size={18} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <h4 className="text-xs font-extrabold text-gray-800 truncate">
                {product.sellerName}
              </h4>
              <span className="px-1.5 py-0.2 rounded bg-pink-50 text-pink-600 text-[8px] font-bold border border-pink-100">
                Mahasiswa UIR
              </span>
            </div>
            <p className="text-[10px] text-gray-500 font-medium flex items-center gap-1 truncate mt-0.5">
              <MapPin size={10} className="text-pink-400 shrink-0" />
              COD: {product.location}
            </p>
          </div>
          <a
            href={generateWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 rounded-xl border border-emerald-100/60 transition-all flex items-center justify-center"
            title="Chat Nego via WA"
          >
            <MessageSquare size={16} />
          </a>
        </div>

        {/* Description */}
        <div className="space-y-1.5">
          <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wide">Deskripsi Barang</h4>
          <p className="text-xs text-gray-600 leading-relaxed font-medium">
            {product.description}
          </p>
        </div>

        {/* Badges / Guarantees */}
        <div className="grid grid-cols-2 gap-2 pt-2 text-[10px] text-gray-500">
          <div className="flex items-center gap-1.5 bg-pink-50/20 p-2.5 rounded-xl border border-pink-100/20">
            <ShieldCheck size={14} className="text-pink-500 shrink-0" />
            <span>Verifikasi KTM Aktif</span>
          </div>
          <div className="flex items-center gap-1.5 bg-pink-50/20 p-2.5 rounded-xl border border-pink-100/20">
            <Sparkles size={14} className="text-pink-500 shrink-0" />
            <span>Transaksi COD Aman</span>
          </div>
        </div>
      </div>

      {/* Checkout Actions Footer */}
      <div className="bg-white rounded-3xl border border-pink-100/50 p-4 shadow-sm flex gap-3">
        <button
          onClick={() => onAddToCart(product)}
          className="flex-1 py-3.5 px-4 bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white rounded-xl text-xs font-bold tracking-wide active:scale-95 transition-all flex items-center justify-center gap-2 shadow-md"
        >
          <ShoppingCart size={15} /> Tambah Ke Keranjang
        </button>
        <button
          onClick={() => onAddToWishlist(product)}
          className="p-3.5 bg-pink-50 text-pink-500 hover:bg-pink-100 rounded-xl border border-pink-100/60 active:scale-95 transition-all"
          title="Simpan ke Favorit"
        >
          ❤️
        </button>
        <button
          onClick={handleShare}
          className={`px-3 py-3.5 text-xs font-bold rounded-xl border transition-all ${
            copiedLink 
              ? "bg-teal-50 text-teal-600 border-teal-100" 
              : "bg-gray-50 text-gray-500 border-gray-200 hover:bg-gray-100"
          }`}
        >
          {copiedLink ? <Check size={14} className="mx-auto" /> : "Share"}
        </button>
      </div>
    </div>
  );
}
