import React, { useState, useRef } from 'react';
import { DEFECT_DATA } from './constants';
import DefectTable from './components/DefectTable';
import { analyzeDefectData } from './services/geminiService';
import { AiAnalysisResult, DefectCategory, DefectItem } from './types';
import { Bot, Loader2, FileText, CheckCircle2, AlertCircle, Plus, Download, Upload } from 'lucide-react';

function App() {
  // Initialize state with the constant data
  const [data, setData] = useState<DefectCategory[]>(DEFECT_DATA);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<AiAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // --- handlers for editing ---

  const handleUpdateCategory = (id: number, field: string, value: string) => {
    setData(prev => prev.map(cat => {
      if (cat.id !== id) return cat;
      
      // If updating top-level properties (title)
      if (field === 'title') {
        return { ...cat, title: value };
      }

      // Handle numeric fields
      if (field === 'totalDefects' || field === 'fixedDefects') {
          const numValue = parseInt(value) || 0;
          if (cat.singleItemData) {
              return {
                  ...cat,
                  singleItemData: {
                      ...cat.singleItemData,
                      [field]: numValue
                  }
              };
          }
      }

      // If updating singleItemData fields (string fields)
      if (cat.singleItemData) {
        return {
          ...cat,
          singleItemData: {
            ...cat.singleItemData,
            [field]: value,
            // Auto-detect 'isDone' if value is 'DONE'
            isDone: value === 'DONE' ? true : cat.singleItemData.isDone
          }
        };
      }
      return cat;
    }));
  };

  const handleUpdateSubItem = (categoryId: number, itemIndex: number, field: string, value: string) => {
    setData(prev => prev.map(cat => {
      if (cat.id !== categoryId || !cat.items) return cat;
      
      const newItems = [...cat.items];
      
      if (field === 'totalDefects' || field === 'fixedDefects') {
          const numValue = parseInt(value) || 0;
          newItems[itemIndex] = {
              ...newItems[itemIndex],
              [field]: numValue
          };
      } else {
          newItems[itemIndex] = {
            ...newItems[itemIndex],
            [field]: value,
            isDone: (field === 'inspectionPlan' || field === 'fixPlan') && value === 'DONE' ? true : newItems[itemIndex].isDone
          };
      }

      return { ...cat, items: newItems };
    }));
  };

  const handleAddCategory = () => {
    const newId = data.length > 0 ? Math.max(...data.map(d => d.id)) + 1 : 1;
    const newCategory: DefectCategory = {
      id: newId,
      title: "รายการใหม่",
      singleItemData: {
        inspectionPlan: "",
        fixPlan: "",
        remark: "",
        totalDefects: 0,
        fixedDefects: 0
      }
    };
    setData([...data, newCategory]);
  };

  const handleDeleteCategory = (id: number) => {
    if (window.confirm("ยืนยันการลบรายการนี้?")) {
      setData(prev => prev.filter(c => c.id !== id));
    }
  };

  const handleAddSubItem = (categoryId: number) => {
    setData(prev => prev.map(cat => {
      if (cat.id !== categoryId) return cat;

      // If it was a single item row, convert singleItemData to the first item in the list
      let currentItems = cat.items || [];
      if (!cat.items && cat.singleItemData) {
        currentItems = [{
          name: "พื้นที่หลัก",
          ...cat.singleItemData
        }];
      }

      return {
        ...cat,
        singleItemData: undefined, // Clear single mode
        items: [
          ...currentItems,
          { name: "ชั้น/ห้อง ใหม่", inspectionPlan: "", fixPlan: "", totalDefects: 0, fixedDefects: 0 }
        ]
      };
    }));
  };

  const handleDeleteSubItem = (categoryId: number, itemIndex: number) => {
    setData(prev => prev.map(cat => {
      if (cat.id !== categoryId || !cat.items) return cat;
      
      const newItems = cat.items.filter((_, idx) => idx !== itemIndex);
      
      if (newItems.length === 0) {
          return {
              ...cat,
              items: undefined,
              singleItemData: { inspectionPlan: "", fixPlan: "", remark: "", totalDefects: 0, fixedDefects: 0 }
          };
      }

      return { ...cat, items: newItems };
    }));
  };

  // --- Import / Export Handlers ---

  const handleExportJson = () => {
    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `vay_defect_backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleImportClick = () => {
    if (fileInputRef.current) {
        fileInputRef.current.click();
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const content = e.target?.result as string;
            const parsedData = JSON.parse(content);
            if (Array.isArray(parsedData)) {
                setData(parsedData);
                alert("Import successful!");
            } else {
                alert("Invalid file format: Data must be an array.");
            }
        } catch (err) {
            console.error(err);
            alert("Error parsing JSON file.");
        }
    };
    reader.readAsText(file);
    // Reset input so same file can be selected again
    event.target.value = ''; 
  };

  // --- AI Analysis ---

  const handleAiAnalysis = async () => {
    setIsAnalyzing(true);
    setError(null);
    try {
      if (!process.env.API_KEY) {
         setTimeout(() => {
             setAnalysis({
                 summary: "ข้อมูลจำลอง: ภาพรวมโครงการมีการดำเนินการแก้ไขไปแล้วบางส่วน (ประมาณ 25%) โดยพื้นที่ส่วนใหญ่ยังอยู่ในขั้นตอนรอดำเนินการตามแผนในช่วงเดือนกุมภาพันธ์ ส่วน Lobby และ Fitness ดำเนินการเสร็จสิ้นแล้ว",
                 progress: 25,
                 criticalPath: ["Corridor ชั้น 3-8", "Electrical Room", "Roof Water Tank Room"]
             });
             setIsAnalyzing(false);
         }, 2000);
         return;
      }

      const result = await analyzeDefectData(data); // Pass current state data
      setAnalysis(result);
    } catch (err) {
      setError("ไม่สามารถเชื่อมต่อกับ AI ได้ในขณะนี้");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-900 pb-12">
      {/* Hidden file input for import */}
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept=".json" 
        style={{ display: 'none' }} 
      />

      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <FileText className="text-blue-600 w-6 h-6" />
                <h1 className="text-xl font-bold text-gray-800 tracking-tight">VAY Chinnakhet <span className="text-gray-500 font-normal text-sm">| Defect Tracking</span></h1>
            </div>
            
            <div className="flex items-center gap-2">
                {/* Import Button */}
                <button 
                    onClick={handleImportClick}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors border border-gray-300"
                    title="Import JSON Backup"
                >
                    <Upload className="w-4 h-4" />
                    <span className="hidden sm:inline">Import</span>
                </button>

                 {/* Export Button */}
                 <button 
                    onClick={handleExportJson}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors border border-gray-300"
                    title="Export JSON Backup"
                >
                    <Download className="w-4 h-4" />
                    <span className="hidden sm:inline">Backup</span>
                </button>

                <div className="h-6 w-px bg-gray-300 mx-1"></div>

                {/* AI Button */}
                <button 
                    onClick={handleAiAnalysis}
                    disabled={isAnalyzing}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        isAnalyzing 
                        ? "bg-gray-100 text-gray-400 cursor-not-allowed" 
                        : "bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg"
                    }`}
                >
                    {isAnalyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Bot className="w-4 h-4" />}
                    {isAnalyzing ? "กำลังวิเคราะห์..." : "วิเคราะห์ด้วย AI"}
                </button>
            </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
                <h2 className="text-2xl font-bold text-gray-900">UPDATE DEFECT</h2>
                <p className="text-gray-600 mt-1">ส่วนกลางโครงการ VAY Chinnakhet</p>
            </div>
            <div className="flex gap-4 text-sm">
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-[#82c95b] rounded border border-gray-400"></div>
                    <span>ดำเนินการแล้วเสร็จ (Done)</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-white rounded border border-gray-400"></div>
                    <span>รอดำเนินการ (Pending)</span>
                </div>
            </div>
        </div>

        {/* AI Analysis Result Card */}
        {analysis && (
            <div className="mb-8 bg-gradient-to-r from-indigo-50 to-blue-50 border border-blue-100 rounded-xl p-6 animate-fade-in shadow-sm">
                <div className="flex items-start gap-4">
                    <div className="p-3 bg-white rounded-lg shadow-sm text-blue-600">
                        <Bot className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">บทวิเคราะห์ความคืบหน้า (AI Insights)</h3>
                        <p className="text-gray-700 leading-relaxed mb-4">{analysis.summary}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-white p-4 rounded-lg border border-gray-200">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm font-medium text-gray-500">ความคืบหน้าโดยรวม</span>
                                    <span className="text-xl font-bold text-blue-600">{analysis.progress}%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2.5">
                                    <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${analysis.progress}%` }}></div>
                                </div>
                            </div>

                            <div className="bg-white p-4 rounded-lg border border-gray-200">
                                <span className="text-sm font-medium text-gray-500 mb-2 block">จุดที่ต้องเร่งตรวจสอบ (Critical Path)</span>
                                <ul className="space-y-1">
                                    {analysis.criticalPath.map((item, idx) => (
                                        <li key={idx} className="flex items-center gap-2 text-sm text-red-600">
                                            <AlertCircle className="w-3 h-3" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* The Table */}
        <DefectTable 
            data={data}
            onUpdateCategory={handleUpdateCategory}
            onUpdateSubItem={handleUpdateSubItem}
            onAddSubItem={handleAddSubItem}
            onDeleteCategory={handleDeleteCategory}
            onDeleteSubItem={handleDeleteSubItem}
        />

        <div className="mt-4 flex justify-center">
            <button 
                onClick={handleAddCategory}
                className="flex items-center gap-2 px-6 py-2 bg-gray-800 hover:bg-black text-white rounded-full shadow-lg transition-transform hover:scale-105"
            >
                <Plus className="w-5 h-5" />
                เพิ่มรายการใหม่ (Add Area)
            </button>
        </div>

        <div className="mt-8 text-center text-sm text-gray-500">
            <p>ข้อมูล ณ วันที่ {new Date().toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric'})}</p>
        </div>
      </main>
    </div>
  );
}

export default App;