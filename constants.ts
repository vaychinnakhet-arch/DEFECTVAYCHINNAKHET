import { DefectCategory } from './types';

export const DEFECT_DATA: DefectCategory[] = [
  {
    id: 1,
    title: "รูปด้าน (Exterior)",
    singleItemData: { inspectionPlan: "DONE", fixPlan: "DONE", fixedDate: "DONE", closedDate: "DONE", totalDefects: 19, fixedDefects: 19, isDone: true }
  },
  {
    id: 2,
    title: "ชั้นดาดฟ้า (Rooftop)",
    singleItemData: { inspectionPlan: "DONE", fixPlan: "DONE", fixedDate: "DONE", closedDate: "DONE", totalDefects: 10, fixedDefects: 10, isDone: true }
  },
  {
    id: 3,
    title: "ทางเดิน (Corridor)",
    items: [
      { name: "ชั้น 2", inspectionPlan: "DONE", fixPlan: "DONE", fixedDate: "DONE", closedDate: "DONE", isDone: true, totalDefects: 16, fixedDefects: 16 },
      { name: "ชั้น 3", inspectionPlan: "", fixPlan: "", remark: "รอ cm ตัดดีเฟค", totalDefects: 23, fixedDefects: 23 },
      { name: "ชั้น 4", inspectionPlan: "", fixPlan: "", remark: "รอ cm ตัดดีเฟค", totalDefects: 23, fixedDefects: 23 },
      { name: "ชั้น 5", inspectionPlan: "5 ก.พ. 69", fixPlan: "DONE", fixedDate: "DONE", closedDate: "5 ก.พ. 69", totalDefects: 39, fixedDefects: 39 },
      { name: "ชั้น 6", inspectionPlan: "1 มี.ค. 69", fixPlan: "1 มี.ค. 69", fixedDate: "1 มี.ค. 69", closedDate: "", totalDefects: 39, fixedDefects: 0 },
      { name: "ชั้น 7", inspectionPlan: "1 มี.ค. 69", fixPlan: "1 มี.ค. 69", fixedDate: "1 มี.ค. 69", closedDate: "", totalDefects: 32, fixedDefects: 0 },
      { name: "ชั้น 8", inspectionPlan: "26 ก.พ. 69", fixPlan: "26 ก.พ. 69", fixedDate: "26 ก.พ. 69", closedDate: "", totalDefects: 9, fixedDefects: 0 },
    ]
  },
  {
    id: 4,
    title: "บันได ST-1",
    singleItemData: { inspectionPlan: "10 ก.พ. 69", fixPlan: "10 ก.พ. 69", fixedDate: "10 ก.พ. 69", totalDefects: 43, fixedDefects: 10 }
  },
  {
    id: 5,
    title: "บันได ST-2",
    singleItemData: { inspectionPlan: "13 ก.พ. 69", fixPlan: "13 ก.พ. 69", fixedDate: "13 ก.พ. 69", totalDefects: 32, fixedDefects: 0 }
  },
  {
    id: 6,
    title: "ลานจอดชั้น 1",
    singleItemData: { inspectionPlan: "6 ก.พ. 69", fixPlan: "6 ก.พ. 69", fixedDate: "6 ก.พ. 69", totalDefects: 13, fixedDefects: 13, isDone: true }
  },
  {
    id: 7,
    title: "ห้องรปภ.",
    singleItemData: { inspectionPlan: "5 ก.พ. 69", fixPlan: "5 ก.พ. 69", fixedDate: "5 ก.พ. 69", totalDefects: 4, fixedDefects: 4, isDone: true }
  },
  {
    id: 8,
    title: "ห้อง MDB.",
    singleItemData: { inspectionPlan: "7 ก.พ. 69", fixPlan: "7 ก.พ. 69", fixedDate: "7 ก.พ. 69", totalDefects: 9, fixedDefects: 9, isDone: true }
  },
  {
    id: 9,
    title: "ห้องนิติ",
    singleItemData: { inspectionPlan: "4 ก.พ. 69", fixPlan: "DONE", fixedDate: "DONE", closedDate: "4 ก.พ. 69", totalDefects: 17, fixedDefects: 17, isDone: true }
  },
  {
    id: 10,
    title: "ห้องซักรีด",
    singleItemData: { inspectionPlan: "4 ก.พ. 69", fixPlan: "DONE", fixedDate: "DONE", closedDate: "4 ก.พ. 69", totalDefects: 10, fixedDefects: 10, isDone: true }
  },
  {
    id: 11,
    title: "ห้องปั้มน้ำ ชั้น 1",
    singleItemData: { inspectionPlan: "4 ก.พ. 69", fixPlan: "DONE", fixedDate: "DONE", closedDate: "4 ก.พ. 69", totalDefects: 9, fixedDefects: 9, isDone: true }
  },
  {
    id: 12,
    title: "ห้องน้ำรปภ",
    singleItemData: { inspectionPlan: "4 ก.พ. 69", fixPlan: "DONE", fixedDate: "DONE", closedDate: "4 ก.พ. 69", totalDefects: 5, fixedDefects: 5, isDone: true }
  },
  {
    id: 13,
    title: "ห้องขยะรวม",
    singleItemData: { inspectionPlan: "19 ก.พ. 69", fixPlan: "19 ก.พ. 69", fixedDate: "19 ก.พ. 69", totalDefects: 19, fixedDefects: 0 }
  },
  {
    id: 14,
    title: "ห้องปั๊มชั้น ดาดฟ้า",
    singleItemData: { inspectionPlan: "DONE", fixPlan: "DONE", fixedDate: "DONE", closedDate: "DONE", totalDefects: 3, fixedDefects: 3, isDone: true }
  },
  {
    id: 15,
    title: "ห้องขยะ ประจำชั้น",
    items: [
      { name: "ชั้น 2", inspectionPlan: "DONE", fixPlan: "DONE", fixedDate: "DONE", closedDate: "DONE", isDone: true, totalDefects: 0, fixedDefects: 0 },
      { name: "ชั้น 3", inspectionPlan: "DONE", fixPlan: "DONE", fixedDate: "DONE", closedDate: "DONE", isDone: true, totalDefects: 0, fixedDefects: 0 },
      { name: "ชั้น 4", inspectionPlan: "5 ก.พ. 69", fixPlan: "", remark: "เก็บของงานระบบ", totalDefects: 0, fixedDefects: 0 },
      { name: "ชั้น 5", inspectionPlan: "5 ก.พ. 69", fixPlan: "", fixedDate: "DONE", closedDate: "5 ก.พ. 69", totalDefects: 7, fixedDefects: 0 },
      { name: "ชั้น 6", inspectionPlan: "5 ก.พ. 69", fixPlan: "", fixedDate: "DONE", closedDate: "5 ก.พ. 69", totalDefects: 8, fixedDefects: 0 },
      { name: "ชั้น 7", inspectionPlan: "5 ก.พ. 69", fixPlan: "", fixedDate: "DONE", closedDate: "5 ก.พ. 69", totalDefects: 9, fixedDefects: 0 },
      { name: "ชั้น 8", inspectionPlan: "5 ก.พ. 69", fixPlan: "", fixedDate: "DONE", closedDate: "5 ก.พ. 69", totalDefects: 9, fixedDefects: 0 },
    ]
  },
  {
    id: 16,
    title: "ห้องไฟฟ้าประจำชั้น",
    items: [
      { name: "ชั้น 2", inspectionPlan: "", fixPlan: "", totalDefects: 2, fixedDefects: 0 },
      { name: "ชั้น 3", inspectionPlan: "", fixPlan: "", totalDefects: 2, fixedDefects: 0 },
      { name: "ชั้น 4", inspectionPlan: "", fixPlan: "", totalDefects: 3, fixedDefects: 0 },
      { name: "ชั้น 5", inspectionPlan: "", fixPlan: "", totalDefects: 2, fixedDefects: 0 },
      { name: "ชั้น 6", inspectionPlan: "", fixPlan: "", totalDefects: 3, fixedDefects: 0 },
      { name: "ชั้น 7", inspectionPlan: "", fixPlan: "", totalDefects: 3, fixedDefects: 0 },
      { name: "ชั้น 8", inspectionPlan: "", fixPlan: "", totalDefects: 3, fixedDefects: 0 },
    ]
  }
];