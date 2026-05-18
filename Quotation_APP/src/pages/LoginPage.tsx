import { Link, useNavigate } from "react-router-dom";
import { Sun, ShieldCheck, Store, ArrowRight, HelpCircle } from "lucide-react";
import { motion } from "motion/react";
import { setRole } from "../lib/auth";

export default function LoginPage() {
  const navigate = useNavigate();

  const handleLogin = (role: "admin" | "supplier") => {
    setRole(role);
    if (role === "admin") {
      navigate("/dashboard");
    } else {
      navigate("/quotations");
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden font-sans text-on-surface">
      {/* Ambient Sunset Background */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&q=80&w=2070')" 
        }}
      >
        {/* Overlay to ensure contrast and warmth */}
        <div className="absolute inset-0 bg-surface/40 backdrop-blur-sm"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"></div>
      </div>

      {/* Main Content Container */}
      <motion.main 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-4xl px-6 py-12 flex flex-col items-center"
      >
        {/* Login Card */}
        <div className="w-full bg-surface-container-lowest/85 backdrop-blur-xl rounded-2xl border border-secondary-container shadow-2xl p-8 md:p-16 flex flex-col items-center text-center">
          {/* Header */}
          <div className="flex flex-col items-center gap-4 mb-12 w-full">
            <div className="w-16 h-16 rounded-full bg-primary-container/20 flex items-center justify-center mb-4 border border-primary-container/30">
              <Sun className="w-8 h-8 text-primary-container" />
            </div>
            <h1 className="font-headline text-3xl md:text-4xl font-bold text-on-surface">供應商報價管理系統</h1>
            <p className="text-lg text-on-surface-variant">歡迎回來，請選擇您的登入身分</p>
          </div>

          {/* Login Options Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl mb-12">
            {/* Administrator Option */}
            <button 
              onClick={() => handleLogin("admin")}
              className="group flex flex-col items-start text-left p-6 rounded-2xl border-2 border-outline-variant/30 bg-surface/50 hover:bg-surface hover:border-primary-container hover:shadow-lg hover:shadow-primary-container/5 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary-container/5 rounded-full blur-xl group-hover:bg-primary-container/10 transition-colors"></div>
              <ShieldCheck className="w-10 h-10 text-primary mb-4" />
              <h2 className="font-headline text-xl font-semibold text-on-surface mb-2 group-hover:text-primary transition-colors">管理員登入</h2>
              <p className="text-sm text-on-surface-variant">系統設定、報價審核與數據分析</p>
              <div className="mt-4 flex items-center gap-1 text-primary font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                進入系統 <ArrowRight className="w-4 h-4" />
              </div>
            </button>

            {/* Supplier Option */}
            <button 
              onClick={() => handleLogin("supplier")}
              className="group flex flex-col items-start text-left p-6 rounded-2xl border-2 border-outline-variant/30 bg-surface/50 hover:bg-surface hover:border-primary-container hover:shadow-lg hover:shadow-primary-container/5 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary-container/5 rounded-full blur-xl group-hover:bg-primary-container/10 transition-colors"></div>
              <Store className="w-10 h-10 text-primary mb-4" />
              <h2 className="font-headline text-xl font-semibold text-on-surface mb-2 group-hover:text-primary transition-colors">供應商登入</h2>
              <p className="text-sm text-on-surface-variant">提交新報價、追蹤審核進度</p>
              <div className="mt-4 flex items-center gap-1 text-primary font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                進入系統 <ArrowRight className="w-4 h-4" />
              </div>
            </button>
          </div>

          {/* Help Link */}
          <button className="text-sm font-semibold text-secondary hover:text-primary transition-colors flex items-center gap-2">
            <HelpCircle className="w-4 h-4" />
            需要協助？聯絡系統管理員
          </button>
        </div>
      </motion.main>

      {/* Footer Branding */}
      <footer className="relative z-10 w-full py-8 text-center mt-auto">
        <p className="text-xs font-bold text-on-surface-variant tracking-[0.2em] opacity-80">GOLDEN HOUR SUPPLY</p>
      </footer>
    </div>
  );
}
