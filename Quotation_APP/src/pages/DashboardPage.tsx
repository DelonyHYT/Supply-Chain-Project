import { Download, Lightbulb, CheckCircle2 } from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";
import { motion } from "motion/react";
import { useState, useMemo, useEffect } from "react";
import { getRole } from "../lib/auth";
import { useNavigate } from "react-router-dom";
import { api } from "../api";

export default function DashboardPage() {
  const navigate = useNavigate();
  const role = getRole();

  const [analysisData, setAnalysisData] = useState<any>(null);
  const [aiInsights, setAiInsights] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [selectedSupplier, setSelectedSupplier] = useState<string>("全部");

  useEffect(() => {
    if (role !== "admin") {
      navigate("/quotations");
      return;
    }

    const fetchData = async () => {
      try {
        const projects = await api.getProjects();
        if (projects.length > 0) {
          const projectId = projects[0].id;
          const [analysis, insights] = await Promise.all([
            api.getProjectAnalysis(projectId),
            api.getAIInsights(projectId)
          ]);
          setAnalysisData(analysis);
          setAiInsights(insights.insights);
        }
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [role, navigate]);

  const barData = useMemo(() => {
    if (!analysisData) return [];
    
    const suppliers = analysisData.suppliers;
    return suppliers.map((s: string) => {
      const row: any = { name: s };
      let total = 0;
      Object.keys(analysisData.category_totals).forEach(cat => {
        const catTotal = analysisData.category_totals[cat][s] || 0;
        row[cat] = catTotal;
        total += catTotal;
      });
      row.total = total;
      return row;
    }).filter((s: any) => selectedSupplier === "全部" || s.name === selectedSupplier);
  }, [analysisData, selectedSupplier]);

  const activeSupplier = selectedSupplier === "全部" ? (analysisData?.suppliers[0] || "") : selectedSupplier;
  
  const pieData = useMemo(() => {
    if (!analysisData || !activeSupplier) return [];
    const colors = ["#f59e0b", "#30c88f", "#eae0b5", "#ffb95f"];
    return Object.keys(analysisData.category_totals).map((cat, idx) => ({
      name: cat,
      value: analysisData.category_totals[cat][activeSupplier] || 0,
      color: colors[idx % colors.length]
    }));
  }, [analysisData, activeSupplier]);

  if (loading) return <div className="p-12 text-center">正在載入分析數據...</div>;
  if (!analysisData) return <div className="p-12 text-center">尚無可用的專案數據。</div>;

  return (
    <div className="w-full px-6 md:px-12 py-8 max-w-[1440px] mx-auto flex flex-col gap-6">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-headline font-bold text-on-surface mb-2">視覺化分析看板</h1>
          <p className="text-on-surface-variant">比較供應商報價並找出成本優化機會。</p>
        </div>
        <button className="bg-primary-container text-white px-6 py-3 rounded-xl text-sm font-bold shadow-sm hover:shadow-md hover:bg-opacity-90 transition-all flex items-center gap-2">
          <Download className="w-5 h-5" />
          匯出報告 (Export)
        </button>
      </div>

      {/* Filter Section */}
      <div className="bg-surface-container-lowest rounded-2xl border border-secondary-container shadow-ambient p-8 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <span className="text-sm font-semibold text-on-surface-variant min-w-[100px]">選擇供應商:</span>
          <div className="flex flex-wrap gap-3">
            <button 
              onClick={() => setSelectedSupplier("全部")}
              className={`px-5 py-2 rounded-full text-sm font-semibold shadow-sm transition-all hover:scale-105 ${selectedSupplier === "全部" ? "bg-primary-container text-white" : "border-2 border-secondary-container text-on-surface"}`}
            >
              全部
            </button>
            {analysisData.suppliers.map((s: string) => (
              <button 
                key={s} 
                onClick={() => setSelectedSupplier(s)}
                className={`px-5 py-2 rounded-full text-sm font-semibold border-2 transition-all hover:scale-105 ${selectedSupplier === s ? "bg-primary-container border-primary-container text-white" : "border-secondary-container text-on-surface hover:border-primary-container hover:text-primary"}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bento Grid Content */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Bar Chart */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="col-span-12 lg:col-span-8 bg-surface-container-lowest rounded-2xl border border-secondary-container shadow-ambient p-8 flex flex-col"
        >
          <div className="mb-8">
            <h2 className="text-xl font-bold text-on-surface">供應商總價對比</h2>
            <p className="text-sm text-on-surface-variant mt-1">
              {selectedSupplier === "全部" ? "所有供應商" : selectedSupplier} 的總成本分析
            </p>
          </div>
          
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eae0b5" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}`} />
                <Tooltip cursor={{ fill: 'rgba(245, 158, 11, 0.05)' }} />
                <Bar dataKey="total" name="總成本" fill="#f59e0b" radius={[10, 10, 0, 0]} barSize={40} />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Pie Chart */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="col-span-12 lg:col-span-4 bg-surface-container-lowest rounded-2xl border border-secondary-container shadow-ambient p-8 flex flex-col"
        >
          <div className="mb-6">
            <h2 className="text-xl font-bold text-on-surface">成本結構分析</h2>
            <p className="text-sm text-on-surface-variant mt-1">{activeSupplier} 的成本佔比</p>
          </div>
          <div className="flex-grow flex flex-col items-center justify-center">
            <div className="h-[250px] w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={5} dataKey="value">
                    {pieData.map((entry, index) => <Cell key={index} fill={entry.color} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-xl font-bold text-on-surface">Total</span>
                <span className="text-sm font-semibold text-on-surface-variant">
                  ${pieData.reduce((sum, item) => sum + item.value, 0).toLocaleString()}
                </span>
              </div>
            </div>
            <div className="w-full space-y-3 mt-4">
              {pieData.map((item) => (
                <div key={item.name} className="flex justify-between items-center p-3 rounded-xl bg-surface-low">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="text-sm font-medium text-on-surface">{item.name}</span>
                  </div>
                  <span className="text-sm font-bold text-on-surface">${item.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* AI Insights Panel */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="col-span-12 bg-[#FFFBEB] rounded-2xl border-2 border-primary/10 shadow-ambient p-8 flex flex-col md:flex-row gap-8 items-start relative overflow-hidden"
        >
          <div className="bg-primary-container/20 p-4 rounded-2xl shrink-0">
            <Lightbulb className="text-primary w-10 h-10" />
          </div>
          <div className="flex-grow z-10">
            <h2 className="text-xl font-bold text-on-surface mb-4">AI 優化建議 (AI Powered Insights)</h2>
            <div className="text-base text-on-surface-variant leading-relaxed whitespace-pre-wrap">
              {aiInsights || "正在由 Gemini 2.0 Flash 分析報價數據..."}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
