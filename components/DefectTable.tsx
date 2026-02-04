import React, { useState, useRef, useEffect } from 'react';
import { DefectCategory, DefectItem } from '../types';
import { Trash2, Plus, Check } from 'lucide-react';

interface DefectTableProps {
  data: DefectCategory[];
  onUpdateCategory: (id: number, field: any, value: string) => void;
  onUpdateSubItem: (categoryId: number, itemIndex: number, field: any, value: string) => void;
  onAddSubItem: (categoryId: number) => void;
  onDeleteCategory: (id: number) => void;
  onDeleteSubItem: (categoryId: number, itemIndex: number) => void;
}

const THAI_MONTHS = [
  'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 
  'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'
];

const DateStatusInput = ({ value, onChange, bgClass, textClass }: { value: string, onChange: (val: string) => void, bgClass: string, textClass: string }) => {
  const [showPopover, setShowPopover] = useState(false);
  const [popoverPos, setPopoverPos] = useState({ top: 0, left: 0 });
  const inputRef = useRef<HTMLInputElement>(null);

  // Close popover on click outside
  useEffect(() => {
    const handleScroll = () => {
        if (showPopover) setShowPopover(false);
    };
    const handleClickOutside = (event: MouseEvent) => {
      // Check if click is on the input or the popover
      const target = event.target as HTMLElement;
      if (inputRef.current && inputRef.current.contains(target)) return;
      
      const popoverEl = document.getElementById('date-status-popover');
      if (popoverEl && popoverEl.contains(target)) return;

      setShowPopover(false);
    };

    if (showPopover) {
        document.addEventListener('mousedown', handleClickOutside);
        window.addEventListener('scroll', handleScroll, true); 
    }
    return () => {
        document.removeEventListener('mousedown', handleClickOutside);
        window.removeEventListener('scroll', handleScroll, true);
    };
  }, [showPopover]);

  const handleFocus = () => {
    if (inputRef.current) {
        const rect = inputRef.current.getBoundingClientRect();
        // Calculate position relative to viewport, but we use fixed positioning for the popover
        setPopoverPos({
            top: rect.bottom + 5,
            left: rect.left + (rect.width / 2)
        });
        setShowPopover(true);
    }
  };

  const handleDateSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.value) return;
    const date = new Date(e.target.value);
    const day = date.getDate();
    const month = THAI_MONTHS[date.getMonth()];
    const year = date.getFullYear().toString().slice(-2); // Short year
    const formatted = `${day} ${month} ${year}`;
    onChange(formatted);
    setShowPopover(false);
  };

  const handleSetDone = () => {
    onChange('DONE');
    setShowPopover(false);
  };

  return (
    <>
        <div className={`h-full w-full ${bgClass}`}>
        <input 
            ref={inputRef}
            type="text"
            className={`w-full h-full p-2 text-center bg-transparent outline-none ${textClass}`}
            value={value || ""}
            onChange={(e) => onChange(e.target.value)}
            onFocus={handleFocus}
            autoComplete="off"
        />
        </div>
        {showPopover && (
            <div 
                id="date-status-popover"
                className="fixed z-[9999] bg-white rounded-lg shadow-xl border border-gray-200 p-3 w-52 flex flex-col gap-3 animate-in fade-in zoom-in-95 duration-100"
                style={{ 
                    top: popoverPos.top, 
                    left: popoverPos.left, 
                    transform: 'translateX(-50%)' 
                }}
            >
                <button 
                    onClick={handleSetDone}
                    className="w-full flex items-center justify-center gap-2 bg-[#82c95b] hover:bg-[#6eb34a] text-black font-bold py-2 rounded-md text-sm transition-colors shadow-sm"
                >
                    <Check size={16} /> DONE (เสร็จสิ้น)
                </button>
                <div className="border-t border-gray-100 pt-2">
                    <label className="text-xs text-gray-500 mb-1.5 block text-left font-medium">เลือกวันที่ (Select Date)</label>
                    <input 
                        type="date" 
                        className="w-full border border-gray-300 rounded p-2 text-sm text-gray-700 focus:border-blue-500 focus:outline-none"
                        onChange={handleDateSelect}
                    />
                </div>
            </div>
        )}
    </>
  );
};

const DefectTable: React.FC<DefectTableProps> = ({ 
  data, 
  onUpdateCategory, 
  onUpdateSubItem,
  onAddSubItem,
  onDeleteCategory,
  onDeleteSubItem
}) => {
  
  // Helper to determine cell background based on content
  const getCellBgClass = (content: string, isDoneOverride?: boolean) => {
    const isDone = isDoneOverride || content === 'DONE';
    return isDone ? 'bg-[#82c95b]' : 'bg-white';
  };

  const getCellTextClass = (content: string, isDoneOverride?: boolean) => {
      const isDone = isDoneOverride || content === 'DONE';
      return isDone ? 'text-black font-semibold' : 'text-gray-800';
  };

  const calculateRemaining = (total: number | undefined, fixed: number | undefined) => {
      const t = total || 0;
      const f = fixed || 0;
      const remaining = t - f;
      return Math.max(0, remaining);
  };

  return (
    <div className="overflow-x-auto shadow-lg border border-gray-400 rounded-lg">
      <table className="w-full min-w-[1400px] border-collapse bg-white text-sm md:text-base">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-400">
            <th className="border-r border-gray-400 p-2 w-16 text-center font-bold">ลำดับ</th>
            <th className="border-r border-gray-400 p-2 text-center font-bold min-w-[200px]">รายการ</th>
            <th className="border-r border-gray-400 p-2 w-20 text-center font-bold text-xs md:text-sm">Defect<br/>ทั้งหมด</th>
            <th className="border-r border-gray-400 p-2 w-20 text-center font-bold text-xs md:text-sm">แก้ไข<br/>แล้ว</th>
            <th className="border-r border-gray-400 p-2 w-20 text-center font-bold text-xs md:text-sm">คงเหลือ</th>
            <th className="border-r border-gray-400 p-2 w-28 text-center font-bold">แผนตรวจ</th>
            <th className="border-r border-gray-400 p-2 w-28 text-center font-bold">แผนแก้ไข</th>
            <th className="border-r border-gray-400 p-2 w-28 text-center font-bold bg-yellow-50 text-yellow-900">แก้ไขเสร็จ</th>
            <th className="border-r border-gray-400 p-2 w-28 text-center font-bold bg-green-50 text-green-900">ตัด Defect</th>
            <th className="p-2 w-48 text-center font-bold border-r border-gray-400">หมายเหตุ</th>
            <th className="p-2 w-12 text-center font-bold text-gray-400"><span className="sr-only">Actions</span></th>
          </tr>
        </thead>
        <tbody>
          {data.map((category) => {
            const hasSubItems = category.items && category.items.length > 0;

            return (
              <React.Fragment key={category.id}>
                {/* Category Header Row */}
                <tr className="border-b border-gray-300 hover:bg-gray-50 group">
                  <td className="border-r border-gray-400 p-2 font-bold text-center align-top bg-white">
                    {category.id}
                  </td>
                  
                  {/* Logic: If single item, render input fields. If sub-items, render just title then sub-rows */}
                  {!hasSubItems ? (
                    <>
                      <td className="border-r border-gray-400 p-0 relative">
                        <input 
                            type="text" 
                            className="w-full h-full p-2 font-bold bg-transparent outline-none focus:bg-blue-50 focus:text-blue-700"
                            value={category.title}
                            onChange={(e) => onUpdateCategory(category.id, 'title', e.target.value)}
                        />
                         {/* Add Sub Item Button */}
                        <button 
                            onClick={() => onAddSubItem(category.id)}
                            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"
                            title="เพิ่มข้อย่อย (Add Sub-item)"
                        >
                            <Plus size={16} />
                        </button>
                      </td>
                      {/* Total Defect */}
                      <td className="border-r border-gray-400 p-0 bg-white">
                        <input 
                            type="number" 
                            min="0"
                            className="w-full h-full p-2 text-center bg-transparent outline-none focus:bg-blue-50"
                            value={category.singleItemData?.totalDefects || 0}
                            onChange={(e) => onUpdateCategory(category.id, 'totalDefects', e.target.value)}
                        />
                      </td>
                      {/* Fixed Defect */}
                      <td className="border-r border-gray-400 p-0 bg-white">
                        <input 
                            type="number"
                            min="0"
                            className="w-full h-full p-2 text-center bg-transparent outline-none focus:bg-blue-50 text-green-700 font-medium"
                            value={category.singleItemData?.fixedDefects || 0}
                            onChange={(e) => onUpdateCategory(category.id, 'fixedDefects', e.target.value)}
                        />
                      </td>
                      {/* Remaining Defect */}
                      <td className="border-r border-gray-400 p-2 text-center font-bold text-red-600 bg-gray-50">
                        {calculateRemaining(category.singleItemData?.totalDefects, category.singleItemData?.fixedDefects)}
                      </td>

                      <td className={`border-r border-gray-400 p-0 ${getCellBgClass(category.singleItemData?.inspectionPlan || "", category.singleItemData?.isDone)}`}>
                        <DateStatusInput 
                            value={category.singleItemData?.inspectionPlan || ""}
                            onChange={(val) => onUpdateCategory(category.id, 'inspectionPlan', val)}
                            bgClass={getCellBgClass(category.singleItemData?.inspectionPlan || "", category.singleItemData?.isDone)}
                            textClass={getCellTextClass(category.singleItemData?.inspectionPlan || "", category.singleItemData?.isDone)}
                        />
                      </td>
                      <td className={`border-r border-gray-400 p-0 ${getCellBgClass(category.singleItemData?.fixPlan || "", category.singleItemData?.isDone)}`}>
                        <DateStatusInput 
                            value={category.singleItemData?.fixPlan || ""}
                            onChange={(val) => onUpdateCategory(category.id, 'fixPlan', val)}
                            bgClass={getCellBgClass(category.singleItemData?.fixPlan || "", category.singleItemData?.isDone)}
                            textClass={getCellTextClass(category.singleItemData?.fixPlan || "", category.singleItemData?.isDone)}
                        />
                      </td>
                      
                      {/* NEW: Fixed Date */}
                      <td className={`border-r border-gray-400 p-0 ${getCellBgClass(category.singleItemData?.fixedDate || "")}`}>
                        <DateStatusInput 
                            value={category.singleItemData?.fixedDate || ""}
                            onChange={(val) => onUpdateCategory(category.id, 'fixedDate', val)}
                            bgClass={getCellBgClass(category.singleItemData?.fixedDate || "")}
                            textClass={getCellTextClass(category.singleItemData?.fixedDate || "")}
                        />
                      </td>
                      
                      {/* NEW: Closed Date */}
                      <td className={`border-r border-gray-400 p-0 ${getCellBgClass(category.singleItemData?.closedDate || "")}`}>
                        <DateStatusInput 
                            value={category.singleItemData?.closedDate || ""}
                            onChange={(val) => onUpdateCategory(category.id, 'closedDate', val)}
                            bgClass={getCellBgClass(category.singleItemData?.closedDate || "")}
                            textClass={getCellTextClass(category.singleItemData?.closedDate || "")}
                        />
                      </td>

                      <td className="border-r border-gray-400 p-0 bg-white">
                        <input 
                            type="text"
                            className="w-full h-full p-2 text-center bg-transparent outline-none"
                            value={category.singleItemData?.remark || ""}
                            onChange={(e) => onUpdateCategory(category.id, 'remark', e.target.value)}
                        />
                      </td>
                      <td className="p-0 text-center bg-white">
                        <button 
                            onClick={() => onDeleteCategory(category.id)}
                            className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                        >
                            <Trash2 size={16} />
                        </button>
                      </td>
                    </>
                  ) : (
                    // Category Header for Group with Items
                    <>
                      <td className="border-r border-gray-400 p-0 bg-white relative" colSpan={9}>
                         <div className="flex items-center justify-between">
                            <input 
                                type="text" 
                                className="w-full h-full p-2 font-bold bg-transparent outline-none focus:bg-blue-50 focus:text-blue-700"
                                value={category.title}
                                onChange={(e) => onUpdateCategory(category.id, 'title', e.target.value)}
                            />
                            <button 
                                onClick={() => onAddSubItem(category.id)}
                                className="mr-2 p-1 text-blue-500 hover:bg-blue-50 rounded"
                                title="เพิ่มข้อย่อย"
                            >
                                <span className="text-xs font-normal flex items-center gap-1"><Plus size={14}/> เพิ่มชั้น/ห้อง</span>
                            </button>
                         </div>
                      </td>
                      <td className="p-0 text-center bg-white border-l border-gray-400" colSpan={2}>
                         <button 
                            onClick={() => onDeleteCategory(category.id)}
                            className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                        >
                            <Trash2 size={16} />
                        </button>
                      </td>
                    </>
                  )}
                </tr>

                {/* Sub-Items Rows */}
                {hasSubItems && category.items?.map((item, index) => (
                  <tr key={`${category.id}-${index}`} className="border-b border-gray-300 hover:bg-gray-50">
                    <td className="border-r border-gray-400 bg-white"></td> {/* Empty ID col */}
                    <td className="border-r border-gray-400 p-0 pl-8 bg-white relative">
                       {/* Indentation visual guide */}
                       <span className="absolute left-4 top-1/2 -translate-y-1/2 w-2 h-[1px] bg-gray-300"></span>
                       <input 
                            type="text"
                            className="w-full h-full p-2 bg-transparent outline-none focus:bg-gray-100"
                            value={item.name}
                            onChange={(e) => onUpdateSubItem(category.id, index, 'name', e.target.value)}
                        />
                    </td>
                    {/* Sub Item Total Defect */}
                    <td className="border-r border-gray-400 p-0 bg-white">
                        <input 
                            type="number"
                            min="0"
                            className="w-full h-full p-2 text-center bg-transparent outline-none focus:bg-blue-50"
                            value={item.totalDefects || 0}
                            onChange={(e) => onUpdateSubItem(category.id, index, 'totalDefects', e.target.value)}
                        />
                    </td>
                     {/* Sub Item Fixed Defect */}
                    <td className="border-r border-gray-400 p-0 bg-white">
                        <input 
                            type="number"
                            min="0"
                            className="w-full h-full p-2 text-center bg-transparent outline-none focus:bg-blue-50 text-green-700 font-medium"
                            value={item.fixedDefects || 0}
                            onChange={(e) => onUpdateSubItem(category.id, index, 'fixedDefects', e.target.value)}
                        />
                    </td>
                     {/* Sub Item Remaining Defect */}
                    <td className="border-r border-gray-400 p-2 text-center font-bold text-red-600 bg-gray-50">
                        {calculateRemaining(item.totalDefects, item.fixedDefects)}
                    </td>

                    <td className={`border-r border-gray-400 p-0 ${getCellBgClass(item.inspectionPlan, item.isDone)}`}>
                        <DateStatusInput 
                            value={item.inspectionPlan}
                            onChange={(val) => onUpdateSubItem(category.id, index, 'inspectionPlan', val)}
                            bgClass={getCellBgClass(item.inspectionPlan, item.isDone)}
                            textClass={getCellTextClass(item.inspectionPlan, item.isDone)}
                        />
                    </td>
                    <td className={`border-r border-gray-400 p-0 ${getCellBgClass(item.fixPlan, item.isDone)}`}>
                        <DateStatusInput 
                            value={item.fixPlan}
                            onChange={(val) => onUpdateSubItem(category.id, index, 'fixPlan', val)}
                            bgClass={getCellBgClass(item.fixPlan, item.isDone)}
                            textClass={getCellTextClass(item.fixPlan, item.isDone)}
                        />
                    </td>

                    {/* NEW: Fixed Date */}
                    <td className={`border-r border-gray-400 p-0 ${getCellBgClass(item.fixedDate || "")}`}>
                        <DateStatusInput 
                            value={item.fixedDate || ""}
                            onChange={(val) => onUpdateSubItem(category.id, index, 'fixedDate', val)}
                            bgClass={getCellBgClass(item.fixedDate || "")}
                            textClass={getCellTextClass(item.fixedDate || "")}
                        />
                    </td>
                    
                    {/* NEW: Closed Date */}
                    <td className={`border-r border-gray-400 p-0 ${getCellBgClass(item.closedDate || "")}`}>
                        <DateStatusInput 
                            value={item.closedDate || ""}
                            onChange={(val) => onUpdateSubItem(category.id, index, 'closedDate', val)}
                            bgClass={getCellBgClass(item.closedDate || "")}
                            textClass={getCellTextClass(item.closedDate || "")}
                        />
                    </td>

                    <td className="border-r border-gray-400 p-0 bg-white">
                        <input 
                            type="text"
                            className="w-full h-full p-2 text-center bg-transparent outline-none"
                            value={item.remark || ""}
                            onChange={(e) => onUpdateSubItem(category.id, index, 'remark', e.target.value)}
                        />
                    </td>
                    <td className="p-0 text-center bg-white">
                        <button 
                            onClick={() => onDeleteSubItem(category.id, index)}
                            className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                        >
                            <Trash2 size={14} />
                        </button>
                    </td>
                  </tr>
                ))}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default DefectTable;