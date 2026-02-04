import { DefectCategory } from './types';

export const DEFECT_DATA: DefectCategory[] = [
  {
    id: 1,
    title: "Corridor",
    items: [
      { name: "ชั้น 2", inspectionPlan: "DONE", fixPlan: "DONE", isDone: true, totalDefects: 10, fixedDefects: 10 },
      { name: "ชั้น 3", inspectionPlan: "3 ก.พ. 26", fixPlan: "10 ก.พ. 26", totalDefects: 15, fixedDefects: 5 },
      { name: "ชั้น 4", inspectionPlan: "10 ก.พ. 26", fixPlan: "17 ก.พ. 26", totalDefects: 8, fixedDefects: 0 },
      { name: "ชั้น 5", inspectionPlan: "14 ก.พ. 26", fixPlan: "21 ก.พ. 26", totalDefects: 12, fixedDefects: 0 },
      { name: "ชั้น 6", inspectionPlan: "19 ก.พ. 26", fixPlan: "26 ก.พ. 26", totalDefects: 20, fixedDefects: 0 },
      { name: "ชั้น 7", inspectionPlan: "22 ก.พ. 26", fixPlan: "1 มี.ค. 26", totalDefects: 5, fixedDefects: 0 },
      { name: "ชั้น 8", inspectionPlan: "28 ก.พ. 26", fixPlan: "7 มี.ค. 26", totalDefects: 7, fixedDefects: 0 },
    ]
  },
  {
    id: 2,
    title: "Main stair [ST-1]",
    items: [
      { name: "ชั้น 1", inspectionPlan: "3 ก.พ. 26", fixPlan: "10 ก.พ. 26", totalDefects: 5, fixedDefects: 2 },
      { name: "ชั้น 2", inspectionPlan: "3 ก.พ. 26", fixPlan: "10 ก.พ. 26", totalDefects: 3, fixedDefects: 1 },
      { name: "ชั้น 3", inspectionPlan: "3 ก.พ. 26", fixPlan: "10 ก.พ. 26", totalDefects: 0, fixedDefects: 0 },
      { name: "ชั้น 4", inspectionPlan: "3 ก.พ. 26", fixPlan: "10 ก.พ. 26", totalDefects: 4, fixedDefects: 0 },
      { name: "ชั้น 5", inspectionPlan: "3 ก.พ. 26", fixPlan: "10 ก.พ. 26", totalDefects: 2, fixedDefects: 0 },
      { name: "ชั้น 6", inspectionPlan: "3 ก.พ. 26", fixPlan: "10 ก.พ. 26", totalDefects: 6, fixedDefects: 0 },
      { name: "ชั้น 7", inspectionPlan: "3 ก.พ. 26", fixPlan: "10 ก.พ. 26", totalDefects: 1, fixedDefects: 0 },
      { name: "ชั้น 8", inspectionPlan: "3 ก.พ. 26", fixPlan: "10 ก.พ. 26", totalDefects: 0, fixedDefects: 0 },
      { name: "ชั้น 9", inspectionPlan: "3 ก.พ. 26", fixPlan: "10 ก.พ. 26", totalDefects: 3, fixedDefects: 0 },
    ]
  },
  {
    id: 3,
    title: "Main stair [ST-2]",
    items: [
      { name: "ชั้น 1", inspectionPlan: "6 ก.พ. 26", fixPlan: "13 ก.พ. 26", totalDefects: 10, fixedDefects: 5 },
      { name: "ชั้น 2", inspectionPlan: "6 ก.พ. 26", fixPlan: "13 ก.พ. 26", totalDefects: 8, fixedDefects: 4 },
      { name: "ชั้น 3", inspectionPlan: "6 ก.พ. 26", fixPlan: "13 ก.พ. 26", totalDefects: 5, fixedDefects: 0 },
      { name: "ชั้น 4", inspectionPlan: "6 ก.พ. 26", fixPlan: "13 ก.พ. 26", totalDefects: 2, fixedDefects: 0 },
      { name: "ชั้น 5", inspectionPlan: "6 ก.พ. 26", fixPlan: "13 ก.พ. 26", totalDefects: 6, fixedDefects: 0 },
      { name: "ชั้น 6", inspectionPlan: "6 ก.พ. 26", fixPlan: "13 ก.พ. 26", totalDefects: 7, fixedDefects: 0 },
      { name: "ชั้น 7", inspectionPlan: "6 ก.พ. 26", fixPlan: "13 ก.พ. 26", totalDefects: 4, fixedDefects: 0 },
      { name: "ชั้น 8", inspectionPlan: "6 ก.พ. 26", fixPlan: "13 ก.พ. 26", totalDefects: 3, fixedDefects: 0 },
    ]
  },
  {
    id: 4,
    title: "Electrical Room",
    items: [
      { name: "ชั้น 2", inspectionPlan: "3 ก.พ. 26", fixPlan: "10 ก.พ. 26", totalDefects: 5, fixedDefects: 0 },
      { name: "ชั้น 3", inspectionPlan: "3 ก.พ. 26", fixPlan: "10 ก.พ. 26", totalDefects: 2, fixedDefects: 0 },
      { name: "ชั้น 4", inspectionPlan: "10 ก.พ. 26", fixPlan: "17 ก.พ. 26", totalDefects: 4, fixedDefects: 0 },
      { name: "ชั้น 5", inspectionPlan: "14 ก.พ. 26", fixPlan: "21 ก.พ. 26", totalDefects: 6, fixedDefects: 0 },
      { name: "ชั้น 6", inspectionPlan: "19 ก.พ. 26", fixPlan: "26 ก.พ. 26", totalDefects: 8, fixedDefects: 0 },
      { name: "ชั้น 7", inspectionPlan: "22 ก.พ. 26", fixPlan: "1 มี.ค. 26", totalDefects: 3, fixedDefects: 0 },
      { name: "ชั้น 8", inspectionPlan: "28 ก.พ. 26", fixPlan: "7 มี.ค. 26", totalDefects: 5, fixedDefects: 0 },
    ]
  },
  {
    id: 5,
    title: "Garbage Room",
    items: [
      { name: "ชั้น 1", inspectionPlan: "12/02/2026", fixPlan: "19 ก.พ. 26", totalDefects: 12, fixedDefects: 6 },
      { name: "ชั้น 2", inspectionPlan: "DONE", fixPlan: "DONE", isDone: true, totalDefects: 4, fixedDefects: 4 },
      { name: "ชั้น 3", inspectionPlan: "DONE", fixPlan: "DONE", isDone: true, totalDefects: 5, fixedDefects: 5 },
      { name: "ชั้น 4", inspectionPlan: "10 ก.พ. 26", fixPlan: "17 ก.พ. 26", totalDefects: 3, fixedDefects: 0 },
      { name: "ชั้น 5", inspectionPlan: "14 ก.พ. 26", fixPlan: "21 ก.พ. 26", totalDefects: 2, fixedDefects: 0 },
      { name: "ชั้น 6", inspectionPlan: "19 ก.พ. 26", fixPlan: "26 ก.พ. 26", totalDefects: 6, fixedDefects: 0 },
      { name: "ชั้น 7", inspectionPlan: "22 ก.พ. 26", fixPlan: "1 มี.ค. 26", totalDefects: 4, fixedDefects: 0 },
      { name: "ชั้น 8", inspectionPlan: "28 ก.พ. 26", fixPlan: "7 มี.ค. 26", totalDefects: 5, fixedDefects: 0 },
    ]
  },
  {
    id: 6,
    title: "Juristic Office",
    singleItemData: { inspectionPlan: "2 ก.พ. 26", fixPlan: "9 ก.พ. 26", totalDefects: 15, fixedDefects: 8 }
  },
  {
    id: 7,
    title: "Laundry Room",
    singleItemData: { inspectionPlan: "2 ก.พ. 26", fixPlan: "9 ก.พ. 26", totalDefects: 8, fixedDefects: 2 }
  },
  {
    id: 8,
    title: "Landscape Area",
    items: [
      { name: "ชั้น 1", inspectionPlan: "12/02/2026", fixPlan: "19 ก.พ. 26", totalDefects: 20, fixedDefects: 5 },
      { name: "ดาดฟ้า", inspectionPlan: "05/02/2026", fixPlan: "12 ก.พ. 26", totalDefects: 10, fixedDefects: 0 },
    ]
  },
  {
    id: 9,
    title: "Main Lobby Area",
    singleItemData: { inspectionPlan: "DONE", fixPlan: "10/02/2026", totalDefects: 25, fixedDefects: 25, isDone: true }
  },
  {
    id: 10,
    title: "Co-working Apace",
    singleItemData: { inspectionPlan: "DONE", fixPlan: "10/02/2026", totalDefects: 15, fixedDefects: 15, isDone: true }
  },
  {
    id: 11,
    title: "Fitness Room",
    singleItemData: { inspectionPlan: "DONE", fixPlan: "10/02/2026", totalDefects: 12, fixedDefects: 12, isDone: true }
  },
  {
    id: 12,
    title: "MDB Room",
    singleItemData: { inspectionPlan: "06/02/2026", fixPlan: "13/02/2026", totalDefects: 8, fixedDefects: 4 }
  },
  {
    id: 13,
    title: "Pump Machine Room",
    singleItemData: { inspectionPlan: "10/02/2026", fixPlan: "17/02/2026", totalDefects: 6, fixedDefects: 0 }
  },
  {
    id: 14,
    title: "Roof Water Tank Room",
    singleItemData: { inspectionPlan: "13/02/2026", fixPlan: "20/02/2026", totalDefects: 5, fixedDefects: 0 }
  },
  {
    id: 15,
    title: "Toilet Room",
    singleItemData: { inspectionPlan: "DONE", fixPlan: "10/02/2026", totalDefects: 10, fixedDefects: 10, isDone: true }
  }
];