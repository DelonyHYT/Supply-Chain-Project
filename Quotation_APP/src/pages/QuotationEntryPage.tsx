import { useParams, useNavigate } from "react-router-dom";
import { Plus, Save, Send, Workflow, Cpu, Box } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { api } from "../api";

export default function QuotationEntryPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [meSubtotal, setMeSubtotal] = useState(0);
  const [eeSubtotal, setEeSubtotal] = useState(0);
  const [otherSubtotal, setOtherSubtotal] = useState(0);

  const total = meSubtotal + eeSubtotal + otherSubtotal;

  const handleSubmit = async () => {
    try {
      // In a real app, we would collect all input values
      // For this demo, we'll just simulate a submission
      alert("報價已提交！");
      navigate("/quotations");
    } catch (error) {
      console.error("Failed to submit quotation:", error);
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto w-full px-6 md:px-12 py-8">
      {/* Header Section */}
      <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-primary-fixed text-on-primary-fixed-variant text-xs font-bold px-3 py-1 rounded-full border border-primary-container">報價中</span>
            <span className="text-on-surface-variant text-xs font-bold tracking-tight">{id || "PRJ-2023-089"}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-headline font-bold text-on-surface mb-1">Supplier Quotation Entry</h1>
          <p className="text-on-surface-variant max-w-2xl">Please provide the itemized pricing for the components below. Ensure all MVA and ME sub-items are accurately filled.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Categories */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* ME (機構件) Card */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-surface-container-lowest rounded-3xl border border-secondary-container p-8 card-shadow shadow-ambient"
          >
            <div className="flex items-center gap-3 mb-6">
              <Workflow className="text-primary w-6 h-6" />
              <h2 className="text-xl font-headline font-bold text-on-surface">ME (機構件)</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {[
                { label: "ME-A/B/C/D Assy", defaultValue: "" },
                { label: "Hinge", defaultValue: "" },
                { label: "Others", defaultValue: "" },
              ].map((item) => (
                <div key={item.label} className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-on-surface">{item.label}</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant font-medium">$</span>
                    <input 
                      type="number" 
                      className="w-full pl-9 pr-4 py-3 rounded-xl border-2 border-secondary-container bg-surface text-sm font-medium focus:border-primary-container focus:ring-0 outline-none transition-all placeholder:text-outline-variant"
                      placeholder="0.00"
                      onChange={(e) => setMeSubtotal(prev => prev + (parseFloat(e.target.value) || 0) * 0)} // Placeholder logic
                    />
                  </div>
                </div>
              ))}
            </div>
            <button className="text-primary font-bold text-sm flex items-center gap-1 hover:text-surface-tint transition-colors group">
              <Plus className="w-4 h-4 transition-transform group-hover:rotate-90" /> 新增自訂項目
            </button>
          </motion.div>

          {/* EE (電子件) Card */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-surface-container-lowest rounded-3xl border border-secondary-container p-8 card-shadow shadow-ambient"
          >
            <div className="flex items-center gap-3 mb-6">
              <Cpu className="text-primary w-6 h-6" />
              <h2 className="text-xl font-headline font-bold text-on-surface">EE (電子件)</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-on-surface">Mainboard</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant font-medium">$</span>
                  <input 
                    type="number" 
                    className="w-full pl-9 pr-4 py-3 rounded-xl border-2 border-secondary-container bg-surface text-sm font-medium focus:border-primary-container focus:ring-0 outline-none transition-all placeholder:text-outline-variant"
                    placeholder="0.00"
                  />
                </div>
              </div>
            </div>
            <button className="text-primary font-bold text-sm flex items-center gap-1 hover:text-surface-tint transition-colors group">
              <Plus className="w-4 h-4 transition-transform group-hover:rotate-90" /> 新增自訂項目
            </button>
          </motion.div>

          {/* Other Part Card */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-surface-container-lowest rounded-3xl border border-secondary-container p-8 card-shadow shadow-ambient"
          >
            <div className="flex items-center gap-3 mb-6">
              <Box className="text-primary w-6 h-6" />
              <h2 className="text-xl font-headline font-bold text-on-surface">Other part (其他零件)</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {[
                { label: "Battery" },
                { label: "Keyboard" },
              ].map((item) => (
                <div key={item.label} className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-on-surface">{item.label}</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant font-medium">$</span>
                    <input 
                      type="number" 
                      className="w-full pl-9 pr-4 py-3 rounded-xl border-2 border-secondary-container bg-surface text-sm font-medium focus:border-primary-container focus:ring-0 outline-none transition-all placeholder:text-outline-variant"
                      placeholder="0.00"
                    />
                  </div>
                </div>
              ))}
            </div>
            <button className="text-primary font-bold text-sm flex items-center gap-1 hover:text-surface-tint transition-colors group">
              <Plus className="w-4 h-4 transition-transform group-hover:rotate-90" /> 新增自訂項目
            </button>
          </motion.div>
        </div>

        {/* Right Column: Summary Panel */}
        <div className="lg:col-span-4 sticky top-28">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-surface-lowest rounded-3xl border border-primary-container p-8 shadow-xl bg-gradient-to-b from-surface-lowest to-surface-low"
          >
            <h3 className="text-xl font-headline font-bold text-on-surface mb-6 border-b border-surface-variant pb-4">Quotation Summary</h3>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-on-surface-variant">ME Subtotal</span>
                <span className="text-sm font-bold text-on-surface">$ {meSubtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-on-surface-variant">EE Subtotal</span>
                <span className="text-sm font-bold text-on-surface">$ {eeSubtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-on-surface-variant">Other Subtotal</span>
                <span className="text-sm font-bold text-on-surface">$ {otherSubtotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="border-t border-surface-variant pt-6 mb-8">
              <div className="flex justify-between items-end">
                <span className="text-sm font-bold text-on-surface">預估總報價金額</span>
                <div className="text-right">
                  <span className="text-3xl font-headline font-bold text-primary">$ {total.toFixed(2)}</span>
                  <p className="text-xs font-bold text-on-surface-variant mt-1">TWD</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button 
                onClick={handleSubmit}
                className="w-full py-4 px-6 bg-primary-container text-white font-bold text-sm rounded-xl shadow-md hover:shadow-lg hover:opacity-90 transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" /> 提交報價 (Submit)
              </button>
              <button className="w-full py-4 px-6 bg-white border-2 border-primary-container text-primary font-bold text-sm rounded-xl hover:bg-surface-variant transition-all flex items-center justify-center gap-2">
                <Save className="w-4 h-4" /> 儲存草稿 (Save Draft)
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
