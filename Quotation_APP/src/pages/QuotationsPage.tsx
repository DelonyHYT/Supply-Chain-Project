import { Search, Plus, MoreVertical, CalendarDays, Download } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { api } from "../api";

export default function QuotationsPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await api.getProjects();
        setProjects(data);
      } catch (error) {
        console.error("Failed to fetch projects:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  if (loading) return <div className="p-12 text-center">Loading projects...</div>;

  return (
    <div className="flex flex-1 max-w-[1440px] mx-auto w-full">
      {/* Sidebar (Filters) */}
      <aside className="hidden lg:block w-[280px] p-8 bg-surface border-r border-surface-variant shrink-0 sticky top-20 h-[calc(100vh-80px)]">
        <h2 className="text-xl font-headline font-bold mb-8">專案篩選</h2>
        <div className="space-y-6">
          <div>
            <label className="text-sm font-semibold text-on-surface-variant block mb-3">狀態</label>
            <div className="space-y-3">
              {[
                { label: "進行中", checked: true },
                { label: "待處理", checked: true },
                { label: "已完成", checked: false },
              ].map((item) => (
                <label key={item.label} className="flex items-center gap-3 cursor-pointer group">
                  <input 
                    type="checkbox" 
                    defaultChecked={item.checked}
                    className="rounded border-outline-variant text-primary focus:ring-primary h-4 w-4 bg-white transition-all group-hover:border-primary" 
                  />
                  <span className="text-sm font-medium transition-colors group-hover:text-primary">{item.label}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="pt-6 border-t border-surface-variant">
            <label className="text-sm font-semibold text-on-surface-variant block mb-3">時間範圍</label>
            <select className="w-full bg-white border-2 border-surface-variant rounded-xl px-4 py-2.5 text-sm font-medium focus:border-primary focus:ring-0 outline-none transition-colors appearance-none cursor-pointer">
              <option>本月</option>
              <option>近三個月</option>
              <option>今年度</option>
              <option>全部</option>
            </select>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 md:p-12 bg-surface-bright">
        {/* Header Actions */}
        <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-headline font-bold text-on-surface mb-2">詢價專案管理</h1>
            <p className="text-on-surface-variant">管理並追蹤所有進行中的供應商詢價專案。</p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full xl:w-auto">
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant w-4 h-4" />
              <input 
                type="text" 
                className="w-full bg-white border-2 border-surface-variant rounded-full pl-11 pr-5 py-2.5 text-sm font-medium focus:border-primary focus:ring-0 outline-none transition-all placeholder:text-outline-variant shadow-sm"
                placeholder="搜尋專案名稱或 ID"
              />
            </div>
            <Link 
              to="/project-create"
              className="bg-primary-container text-white hover:bg-inverse-primary transition-all duration-300 px-6 py-2.5 rounded-full font-bold text-sm flex items-center gap-2 whitespace-nowrap shadow-md hover:shadow-lg active:scale-95 w-full sm:w-auto justify-center"
            >
              <Plus className="w-5 h-5" />
              建立新專案
            </Link>
            <button 
              onClick={() => alert("專案配置已匯出！您現在可以使用 GeminiCLI 在地端載入此專案。")}
              className="bg-white border-2 border-primary text-primary hover:bg-surface-variant transition-all duration-300 px-6 py-2.5 rounded-full font-bold text-sm flex items-center gap-2 whitespace-nowrap shadow-md hover:shadow-lg active:scale-95 w-full sm:w-auto justify-center"
            >
              <Download className="w-5 h-5" />
              下載到 GeminiCLI
            </button>
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <Link 
                to={`/quotation-entry/${project.id}`}
                className="bg-surface rounded-3xl border border-secondary-container p-8 shadow-ambient hover:shadow-xl hover:bg-[#FFFAEC] transition-all duration-300 flex flex-col gap-4 group relative overflow-hidden h-full"
              >
                <div className="flex justify-between items-start">
                  <span className="text-xs font-bold text-on-surface-variant tracking-wider">{project.id}</span>
                  <button className="p-2 text-on-surface-variant hover:text-primary transition-colors rounded-full hover:bg-surface-dim">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>
                <h3 className="text-xl font-headline font-bold text-on-surface group-hover:text-primary transition-colors leading-snug">
                  {project.name}
                </h3>
                <div className="flex items-center gap-2 text-sm font-medium text-on-surface-variant">
                  <CalendarDays className="w-4 h-4" />
                  <span>截止日期: {new Date(project.deadline).toLocaleDateString()}</span>
                </div>
                <div className="flex flex-wrap gap-2 mt-auto pt-4">
                  <span className="px-4 py-1.5 rounded-full text-xs font-bold transition-colors bg-white/50 border border-outline-variant text-on-surface group-hover:bg-white">
                    {project.status || "進行中"}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
