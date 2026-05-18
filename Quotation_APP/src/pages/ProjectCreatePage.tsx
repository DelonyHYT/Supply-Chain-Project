import { useState, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";

export default function ProjectCreatePage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [deadline, setDeadline] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const field_configs = {
      ME: ["ME-A/B/C/D Assy", "Hinge", "Others"],
      EE: ["Mainboard"],
      Other: ["Battery", "Keyboard"]
    };

    try {
      await api.createProject({
        name,
        code,
        deadline: new Date(deadline).toISOString(),
        field_configs
      });
      alert("專案建立成功！");
      navigate("/quotations");
    } catch (error) {
      console.error("Failed to create project:", error);
      alert("建立失敗。");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-8 bg-surface-container-lowest rounded-3xl border border-secondary-container mt-12 shadow-ambient">
      <h1 className="text-3xl font-headline font-bold mb-8">建立新詢價專案</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex flex-col gap-2">
          <label className="font-bold">專案名稱</label>
          <input 
            className="border-2 border-secondary-container rounded-xl p-3"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="font-bold">專案編號</label>
          <input 
            className="border-2 border-secondary-container rounded-xl p-3"
            value={code}
            onChange={e => setCode(e.target.value)}
            required
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="font-bold">截止日期</label>
          <input 
            type="date"
            className="border-2 border-secondary-container rounded-xl p-3"
            value={deadline}
            onChange={e => setDeadline(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="w-full bg-primary-container text-white font-bold py-4 rounded-xl">
          建立專案
        </button>
      </form>
    </div>
  );
}
