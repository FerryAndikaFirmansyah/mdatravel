import { motion } from "framer-motion";
import { useState } from "react";
import { Search, MapPin, Calendar, Users, ChevronDown } from "lucide-react";

const tabs = [
  { id: "reguler", label: "Umrah Reguler", icon: "🕋" },
  { id: "plus", label: "Umrah Plus", icon: "✈️" },
  { id: "vip", label: "Umrah VIP", icon: "⭐" },
  { id: "custom", label: "Custom", icon: "📋" },
];

const SearchFilterBar = () => {
  const [activeTab, setActiveTab] = useState("reguler");

  return (
    <section className="relative z-20 -mt-8 mb-8">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-5xl mx-auto"
        >
          <div className="bg-white rounded-2xl shadow-elevated overflow-hidden">
            {/* Tabs */}
            <div className="flex border-b border-border/50">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center gap-2 px-5 py-4 text-sm font-medium transition-all duration-300 flex-1 justify-center ${
                    activeTab === tab.id
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                  }`}
                >
                  <span className="text-base">{tab.icon}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="tab-indicator"
                      className="absolute bottom-0 left-4 right-4 h-0.5 bg-primary rounded-full"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Fields */}
            <div className="p-5 md:p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 md:gap-4">
                {/* Tujuan */}
                <div className="lg:col-span-1">
                  <label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wider">
                    <MapPin size={12} />
                    Tujuan
                  </label>
                  <div className="relative">
                    <select className="w-full appearance-none bg-green-light/60 border border-border/60 rounded-xl px-3.5 py-2.5 text-sm font-medium text-foreground focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all cursor-pointer pr-8">
                      <option>Makkah & Madinah</option>
                      <option>Makkah, Madinah & Istanbul</option>
                      <option>Makkah, Madinah & Cairo</option>
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                  </div>
                </div>

                {/* Keberangkatan */}
                <div className="lg:col-span-1">
                  <label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wider">
                    <Calendar size={12} />
                    Keberangkatan
                  </label>
                  <input
                    type="month"
                    defaultValue="2026-11"
                    className="w-full bg-green-light/60 border border-border/60 rounded-xl px-3.5 py-2.5 text-sm font-medium text-foreground focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  />
                </div>

                {/* Durasi */}
                <div className="lg:col-span-1">
                  <label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wider">
                    <Calendar size={12} />
                    Durasi
                  </label>
                  <div className="relative">
                    <select className="w-full appearance-none bg-green-light/60 border border-border/60 rounded-xl px-3.5 py-2.5 text-sm font-medium text-foreground focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all cursor-pointer pr-8">
                      <option>9 Hari</option>
                      <option>12 Hari</option>
                      <option>14 Hari</option>
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                  </div>
                </div>

                {/* Jumlah Jamaah */}
                <div className="lg:col-span-1">
                  <label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wider">
                    <Users size={12} />
                    Jamaah
                  </label>
                  <div className="relative">
                    <select className="w-full appearance-none bg-green-light/60 border border-border/60 rounded-xl px-3.5 py-2.5 text-sm font-medium text-foreground focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all cursor-pointer pr-8">
                      <option>1 Orang</option>
                      <option>2 Orang</option>
                      <option>3 Orang</option>
                      <option>4 Orang</option>
                      <option>5+ Orang</option>
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                  </div>
                </div>

                {/* Search Button */}
                <div className="lg:col-span-1 flex items-end">
                  <a
                    href="#packages"
                    className="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-2.5 rounded-xl shadow-green hover:shadow-lg transition-all duration-300 hover:scale-[1.02] text-sm"
                  >
                    <Search size={16} />
                    Cari Paket
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SearchFilterBar;
