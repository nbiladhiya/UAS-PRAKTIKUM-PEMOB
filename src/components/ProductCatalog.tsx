import { useState, useEffect } from "react";
import { Product } from "../types";
import { Search, SlidersHorizontal, Laptop, Keyboard, Mouse, Headphones, Monitor, Sparkles, RefreshCw, Star } from "lucide-react";

interface ProductCatalogProps {
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onAddToWishlist: (product: Product) => void;
}

// Student Marketplace second-hand context attributes generator
const enhanceProductWithStudentContext = (product: Product): Product => {
  const conditions: Array<"Sangat Baik" | "Baik" | "Layak Pakai"> = ["Sangat Baik", "Baik", "Layak Pakai"];
  const locations = [
    "Fakultas Teknik (Lab Komputer)",
    "Fakultas Hukum (Kantin)",
    "Perpustakaan UIR Lantai 2",
    "Gedung Rektorat (Lobi)",
    "Kost dekat Gerbang Belakang UIR",
    "Asrama Mahasiswa",
    "Fakultas Ilmu Komunikasi"
  ];
  const sellers = [
    "Dwi Nabila D.", "Rian Hidayat", "Siti Aminah", "Budi Santoso", 
    "Andi Pratama", "Nabila Khairunnisa", "Rendi Wijaya", "Lutfi Hakim"
  ];

  const idMod = product.id % 7;
  const condMod = product.id % 3;
  const sellerMod = product.id % 8;
  const categoryIndex = product.id % 5;

  let title = product.title;
  let category = product.category;
  let price = product.price;
  let thumbnail = product.thumbnail;
  let description = product.description;

  // 0: Laptop bekas, 1: Keyboard mekanik, 2: Mouse, 3: Headset, 4: Monitor
  if (categoryIndex === 0) {
    category = "Laptop bekas";
    const laptops = [
      {
        title: "MacBook Air M1 2020 Gray (8GB/256GB)",
        price: 599,
        thumbnail: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80",
        description: "Baterai masih sehat CC 120, bodi mulus 95%, minus lecet pemakaian wajar. Cocok buat nugas pemrograman."
      },
      {
        title: "ThinkPad X280 Core i5 Ringan & Tangguh",
        price: 249,
        thumbnail: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=400&q=80",
        description: "RAM 8GB, SSD 256GB. Sangat andal untuk kuliah Teknik Informatika, keyboard empuk khas Thinkpad."
      },
      {
        title: "Asus ROG Strix G15 Gaming Laptop",
        price: 799,
        thumbnail: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=400&q=80",
        description: "Ryzen 7, RTX 3050 Ti, RAM 16GB. Lancar jaya buat rendering 3D dan game berat."
      },
      {
        title: "Dell Latitude 7490 Slim Profesional",
        price: 289,
        thumbnail: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=400&q=80",
        description: "Intel Core i7 Gen 8, RAM 16GB, SSD 512GB. Baterai awet sampai 5 jam, layar IPS Full HD."
      }
    ];
    const item = laptops[product.id % laptops.length];
    title = item.title;
    price = item.price;
    thumbnail = item.thumbnail;
    description = item.description;
  } else if (categoryIndex === 1) {
    category = "Keyboard mekanik";
    const keyboards = [
      {
        title: "Keychron K2 v2 Wireless Blue Switch",
        price: 65,
        thumbnail: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=400&q=80",
        description: "Kondisi mulus, kelengkapan box penuh, keycaps bonus masih ada. Koneksi bluetooth lancar."
      },
      {
        title: "VortexSeries VX5 Pro RGB Hot-swappable",
        price: 35,
        thumbnail: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=400&q=80",
        description: "Outemu Red Switch, sudah di-mod lube stabilizer jadi suara thacky dan empuk."
      },
      {
        title: "Rexus Legionare MX5.2 TKL Gaming",
        price: 24,
        thumbnail: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=400&q=80",
        description: "Blue Switch berisik clicky mantap, LED RGB normal semua, jarang dipakai."
      },
      {
        title: "Royal Kludge RK61 60% White Dual Mode",
        price: 42,
        thumbnail: "https://images.unsplash.com/photo-1626958390898-162d3577f593?auto=format&fit=crop&w=400&q=80",
        description: "Compact layout, Brown Switch silent-tactile. Cocok buat meja kosan yang sempit."
      }
    ];
    const item = keyboards[product.id % keyboards.length];
    title = item.title;
    price = item.price;
    thumbnail = item.thumbnail;
    description = item.description;
  } else if (categoryIndex === 2) {
    category = "Mouse";
    const mice = [
      {
        title: "Logitech MX Master 3S Graphite",
        price: 89,
        thumbnail: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=400&q=80",
        description: "Sangat ergonomis, scroll roda magspeed kencang. Nyaman banget buat coding berjam-jam."
      },
      {
        title: "Logitech G304 Lightspeed Wireless",
        price: 29,
        thumbnail: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=400&q=80",
        description: "Sensor HERO presisi, irit baterai AA, respon kilat tanpa delay."
      },
      {
        title: "Razer DeathAdder Essential Black",
        price: 19,
        thumbnail: "https://images.unsplash.com/photo-1613141411244-0e4ac259d217?auto=format&fit=crop&w=400&q=80",
        description: "Kabel kokoh, klik taktil responsif 6400 DPI. Sesuai dengan kontur tangan kanan."
      },
      {
        title: "Glorious Model O Lightweight Pink",
        price: 49,
        thumbnail: "https://images.unsplash.com/photo-1586330591833-665e3439b1e7?auto=format&fit=crop&w=400&q=80",
        description: "Desain berlubang super ringan (67g). Kabel lentur, estetika pink cantik."
      }
    ];
    const item = mice[product.id % mice.length];
    title = item.title;
    price = item.price;
    thumbnail = item.thumbnail;
    description = item.description;
  } else if (categoryIndex === 3) {
    category = "Headset";
    const headsets = [
      {
        title: "HyperX Cloud II Pro Gaming Headset",
        price: 55,
        thumbnail: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80",
        description: "Virtual 7.1 surround sound. Busa kuping super empuk, mikrofon bisa dilepas pasang."
      },
      {
        title: "Razer BlackShark V2 X Noise Cancelling",
        price: 39,
        thumbnail: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=400&q=80",
        description: "Suara bass solid, isolasi suara luar mantap untuk fokus nugas di kantin."
      },
      {
        title: "Sony WH-1000XM4 Noise Cancelling",
        price: 180,
        thumbnail: "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=400&q=80",
        description: "ANC nomor satu di dunia, baterai awet 30 jam. Suara premium berkelas."
      },
      {
        title: "dbE HMC80 Studio Monitoring Headphone",
        price: 22,
        thumbnail: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=400&q=80",
        description: "Flat sound signature, akurat buat mixing audio atau editing video tugas kuliah."
      }
    ];
    const item = headsets[product.id % headsets.length];
    title = item.title;
    price = item.price;
    thumbnail = item.thumbnail;
    description = item.description;
  } else {
    category = "Monitor";
    const monitors = [
      {
        title: "LG 24MK600 IPS Borderless 24\"",
        price: 99,
        thumbnail: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=400&q=80",
        description: "Panel IPS warna akurat, 75Hz Radeon FreeSync. Bezel tipis estetik."
      },
      {
        title: "Samsung Curved Monitor 24 Inch CF390",
        price: 85,
        thumbnail: "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?auto=format&fit=crop&w=400&q=80",
        description: "Layar lengkung 1800R nyaman di mata, kontras tinggi, bodi slim elegan."
      },
      {
        title: "AOC 24G2E IPS 144Hz Gaming Monitor",
        price: 125,
        thumbnail: "https://images.unsplash.com/photo-1547119957-637f8679db1e?auto=format&fit=crop&w=400&q=80",
        description: "Respon 1ms, 144Hz super smooth buat CS:GO atau Valorant setelah nugas."
      },
      {
        title: "Xiaomi Desktop Monitor 1C 23.8\" 60Hz",
        price: 69,
        thumbnail: "https://images.unsplash.com/photo-1551645121-d1034da75057?auto=format&fit=crop&w=400&q=80",
        description: "Layar minimalis, bezel tipis 3 sisi, warna tajam, ramah anggaran mahasiswa."
      }
    ];
    const item = monitors[product.id % monitors.length];
    title = item.title;
    price = item.price;
    thumbnail = item.thumbnail;
    description = item.description;
  }

  return {
    ...product,
    title,
    category,
    price,
    thumbnail,
    images: [thumbnail],
    description,
    condition: conditions[condMod],
    sellerName: sellers[sellerMod],
    sellerContact: "081268006211",
    location: locations[idMod],
  };
};

export default function ProductCatalog({ onSelectProduct, onAddToCart, onAddToWishlist }: ProductCatalogProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [sortBy, setSortBy] = useState<string>("default");

  // Fetch products from DummyJSON
  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetch 100 products to ensure we have a rich list for catalog sorting & searching
      const response = await fetch("https://dummyjson.com/products?limit=60");
      if (!response.ok) {
        throw new Error("Gagal mengambil data dari API DummyJSON (Status: " + response.status + ")");
      }
      const data = await response.json();
      
      // Enhance with Student Second-Hand Context
      const studentProducts = data.products.map((p: Product) => enhanceProductWithStudentContext(p));
      setProducts(studentProducts);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Terjadi kesalahan jaringan.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Filter Categories Mapper (combining standard categories into campus relevant bins)
  const getMappedCategory = (cat: string) => {
    return cat;
  };

  const getCategoryIcon = (mapped: string) => {
    switch (mapped) {
      case "Laptop bekas":
        return <Laptop size={14} />;
      case "Keyboard mekanik":
        return <Keyboard size={14} />;
      case "Mouse":
        return <Mouse size={14} />;
      case "Headset":
        return <Headphones size={14} />;
      case "Monitor":
        return <Monitor size={14} />;
      default:
        return <Laptop size={14} />;
    }
  };

  // Extract unique categories (mapped)
  const categories = ["All", "Laptop bekas", "Keyboard mekanik", "Mouse", "Headset", "Monitor"];

  // Filter and Search logic (Instant update with state)
  const filteredProducts = products.filter((product) => {
    const matchesSearch = 
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (product.brand && product.brand.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (product.condition && product.condition.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (product.location && product.location.toLowerCase().includes(searchQuery.toLowerCase()));

    const mappedCat = getMappedCategory(product.category);
    const matchesCategory = selectedCategory === "All" || mappedCat === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Sort logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    return 0; // Default
  });

  return (
    <div id="product-catalog-container" className="space-y-5">
      
      {/* Search Header and Inputs */}
      <div className="bg-white rounded-2xl border border-pink-100/50 p-4 shadow-sm space-y-3">
        {/* Search Input bar */}
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-pink-400">
            <Search size={18} />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari laptop bekas, keyboard mekanik, mouse, headset, monitor..."
            className="w-full text-sm pl-10 pr-10 py-2.5 rounded-xl bg-pink-50/20 border border-pink-100 focus:outline-none focus:ring-2 focus:ring-pink-200 focus:border-pink-300 transition-all"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery("")}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-pink-500 text-xs font-bold"
            >
              Clear
            </button>
          )}
        </div>

        {/* Filter Pill List */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <span className="text-[10px] font-bold text-gray-400 uppercase shrink-0 mr-1 flex items-center gap-1">
            <SlidersHorizontal size={10} /> Kategori:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 border ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-pink-400 to-rose-400 text-white border-pink-400 shadow-sm"
                  : "bg-white text-gray-600 border-pink-100 hover:bg-pink-50/30"
              }`}
            >
              {cat !== "All" && getCategoryIcon(cat)}
              {cat}
            </button>
          ))}
        </div>

        {/* Sorting Dropdown & Stats */}
        <div className="flex justify-between items-center text-xs text-gray-500 pt-1 border-t border-pink-50/50">
          <p className="font-medium">
            Menampilkan <span className="text-pink-500 font-bold font-mono">{sortedProducts.length}</span> produk barang bekas
          </p>
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-medium">Urutkan:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-pink-50/30 text-xs font-bold text-gray-700 rounded-lg border border-pink-100 px-2 py-1 outline-none focus:ring-1 focus:ring-pink-300"
            >
              <option value="default">Rekomendasi</option>
              <option value="price-asc">Harga Terendah</option>
              <option value="price-desc">Harga Tertinggi</option>
              <option value="rating">Ulasan Terbaik</option>
            </select>
          </div>
        </div>
      </div>

      {/* Info Banner */}
      <div className="bg-pink-50/40 rounded-xl p-3 border border-pink-100/40 text-[11px] text-pink-700 flex items-start gap-2">
        <Sparkles size={14} className="text-pink-400 shrink-0 mt-0.5" />
        <p className="font-medium leading-relaxed">
          Semua produk di bawah bersumber dari <span className="font-bold font-mono">DummyJSON</span>, disimulasikan sebagai barang second-hand mahasiswa Universitas Islam Riau (UIR).
        </p>
      </div>

      {/* Main List Area */}
      {loading ? (
        /* Loading Skeletons */
        <div id="catalog-loading" className="grid grid-cols-2 gap-4">
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <div key={num} className="bg-white rounded-2xl p-3 border border-pink-100/30 space-y-3 animate-pulse">
              <div className="w-full aspect-square bg-gray-100 rounded-xl" />
              <div className="h-4 bg-gray-100 rounded w-3/4" />
              <div className="h-3 bg-gray-100 rounded w-1/2" />
              <div className="flex justify-between items-center pt-2">
                <div className="h-5 bg-gray-100 rounded w-1/3" />
                <div className="h-7 w-7 bg-gray-100 rounded-lg" />
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        /* Error State */
        <div id="catalog-error" className="text-center py-12 px-4 bg-white rounded-2xl border border-pink-100 flex flex-col items-center justify-center space-y-4">
          <div className="w-12 h-12 bg-red-50 text-red-500 rounded-full flex items-center justify-center">
            <RefreshCw className="animate-spin" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-gray-800">Gagal Memuat Produk</h4>
            <p className="text-xs text-gray-500 mt-1">{error}</p>
          </div>
          <button
            onClick={fetchProducts}
            className="px-4 py-2 bg-pink-500 hover:bg-pink-600 text-white rounded-xl text-xs font-bold tracking-wide active:scale-95 transition-all shadow"
          >
            Coba Lagi
          </button>
        </div>
      ) : sortedProducts.length === 0 ? (
        /* Empty State */
        <div id="catalog-empty" className="text-center py-16 px-4 bg-white rounded-2xl border border-pink-50/50 flex flex-col items-center justify-center">
          <div className="w-14 h-14 bg-pink-50 text-pink-400 rounded-full flex items-center justify-center mb-3">
            <Search size={24} />
          </div>
          <h4 className="text-sm font-bold text-gray-800">Produk Tidak Ditemukan</h4>
          <p className="text-xs text-gray-500 mt-1 max-w-xs mx-auto">
            Tidak ada produk bekas yang cocok dengan "{searchQuery}" di kategori {selectedCategory}. Coba cari kata kunci lainnya.
          </p>
        </div>
      ) : (
        /* Grid of Products */
        <div id="product-grid" className="grid grid-cols-2 gap-4">
          {sortedProducts.map((product) => {
            // Price after discount (simulated thrift bargaining!)
            const thriftPrice = Math.round(product.price * (1 - product.discountPercentage / 100));

            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-pink-100/50 p-3 hover:border-pink-300 hover:shadow-md transition-all duration-200 flex flex-col justify-between group cursor-pointer relative"
                onClick={() => onSelectProduct(product)}
              >
                {/* Condition Tag */}
                <span className={`absolute top-2.5 left-2.5 z-10 px-1.5 py-0.5 rounded-lg text-[9px] font-bold border shadow-sm ${
                  product.condition === "Sangat Baik" 
                    ? "bg-teal-50 text-teal-600 border-teal-100" 
                    : product.condition === "Baik"
                    ? "bg-blue-50 text-blue-600 border-blue-100"
                    : "bg-amber-50 text-amber-600 border-amber-100"
                }`}>
                  {product.condition}
                </span>

                {/* Rating Overlay */}
                <div className="absolute top-2.5 right-2.5 z-10 px-1.5 py-0.5 rounded-lg bg-black/50 text-white text-[9px] font-bold flex items-center gap-0.5">
                  <Star size={9} className="fill-amber-400 text-amber-400" />
                  <span>{product.rating.toFixed(1)}</span>
                </div>

                {/* Thumbnail Image */}
                <div className="w-full aspect-square bg-pink-50/30 rounded-xl overflow-hidden flex items-center justify-center relative mb-2">
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Info and Details */}
                <div className="space-y-1 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Category Label */}
                    <p className="text-[9px] font-bold text-pink-400 uppercase tracking-wider">
                      {getMappedCategory(product.category)}
                    </p>
                    {/* Title */}
                    <h4 className="font-display font-bold text-xs text-gray-800 line-clamp-2 leading-snug group-hover:text-pink-600 transition-colors">
                      {product.title}
                    </h4>
                    {/* Seller details */}
                    <p className="text-[9px] text-gray-400 font-medium truncate mt-0.5">
                      Seller: {product.sellerName}
                    </p>
                  </div>

                  {/* Pricing and Action Footer */}
                  <div className="pt-2 border-t border-pink-50/50 mt-1 flex flex-col justify-end">
                    <div className="flex items-baseline gap-1">
                      <span className="font-mono font-extrabold text-sm text-pink-600">
                        ${thriftPrice}
                      </span>
                      {product.discountPercentage > 0 && (
                        <span className="font-mono text-[9px] text-gray-400 line-through">
                          ${product.price}
                        </span>
                      )}
                    </div>
                    {/* Seller Location */}
                    <span className="text-[8px] text-gray-400 truncate mt-0.5 block">
                      📍 {product.location?.split(" (")[0]}
                    </span>
                  </div>
                </div>

                {/* CTA Overlay for Hover or Quick Actions */}
                <div className="mt-2.5 flex gap-1.5 w-full">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddToCart(product);
                    }}
                    className="flex-1 py-1.5 px-2 bg-pink-500 hover:bg-pink-600 text-white rounded-lg text-[10px] font-bold tracking-wide active:scale-95 transition-all flex items-center justify-center gap-1 shadow-sm"
                  >
                    Beli
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddToWishlist(product);
                    }}
                    className="p-1.5 bg-pink-50 text-pink-500 hover:bg-pink-100 rounded-lg text-[10px] font-bold active:scale-95 transition-all border border-pink-100/60"
                    title="Simpan ke Wishlist"
                  >
                    ❤️
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
