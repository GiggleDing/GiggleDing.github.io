export type JourneyStop = {
  /** 序号：01 - 05 */
  index: string;
  /** 起止时间，例如 2007.09 — 2013.06 */
  period: string;
  /** 时间轴左侧的大号年份 */
  year: string;
  /** 月份或状态小字 */
  sub: string;
  /** 阶段名：小学 / 初中 / 高中 / 大学 / 工作 */
  phase: string;
  /** 英文小标签 */
  tag: string;
  /** 学校 / 单位名称 */
  title: string;
  /** 所在地 */
  place: string;
  /** 地图浮层里显示的短地点 */
  short: string;
  /** 一句话介绍 */
  desc: string;
  /** 经纬度（高德 / GCJ-02，与高德瓦片对齐） */
  lat: number;
  lng: number;
  /** 点击后地图飞到的缩放级别 */
  zoom: number;
  /** now 表示「至今」的当前阶段 */
  current?: boolean;
};

export const journeyStops: JourneyStop[] = [
  {
    index: '01',
    period: '2007.09 — 2013.06',
    year: '2007',
    sub: '09',
    phase: '小学',
    tag: 'PRIMARY SCHOOL',
    title: '庄浪县第一小学',
    place: '甘肃省平凉市庄浪县 · 东关街',
    short: '庄浪县第一小学',
    desc: '在庄浪县第一小学度过六年小学时光。对世界的最初认识，从这里开始。',
    lat: 35.204989,
    lng: 106.04751,
    zoom: 16,
  },
  {
    index: '02',
    period: '2013.09 — 2016.06',
    year: '2013',
    sub: '09',
    phase: '初中',
    tag: 'JUNIOR HIGH',
    title: '庄浪县水洛中学',
    place: '甘肃省平凉市庄浪县 · 东关街',
    short: '庄浪县水洛中学',
    desc: '升入庄浪县水洛中学，完成三年初中学业。少年时代，在熟悉的县城里慢慢展开。',
    lat: 35.208049,
    lng: 106.051002,
    zoom: 16,
  },
  {
    index: '03',
    period: '2016.09 — 2019.06',
    year: '2016',
    sub: '09',
    phase: '高中',
    tag: 'SENIOR HIGH',
    title: '庄浪县第一中学',
    place: '甘肃省平凉市庄浪县 · 迎宾南街',
    short: '庄浪县第一中学',
    desc: '在庄浪县第一中学读完三年高中。三年之后，背起行囊离开家乡，南下求学。',
    lat: 35.195855,
    lng: 106.036277,
    zoom: 16,
  },
  {
    index: '04',
    period: '2019.09 — 2023.06',
    year: '2019',
    sub: '09',
    phase: '大学',
    tag: 'UNIVERSITY',
    title: '武汉大学',
    place: '湖北省武汉市武昌区 · 珞珈山',
    short: '武汉大学',
    desc: '从甘肃庄浪来到江城武汉，在珞珈山下的武汉大学完成四年大学学业。',
    lat: 30.536243,
    lng: 114.364514,
    zoom: 15,
  },
  {
    index: '05',
    period: '2024.08 — 至今',
    year: '2024',
    sub: '08',
    phase: '工作',
    tag: 'NOW · CURRENT',
    title: '中国联通甘肃省分公司',
    place: '甘肃省兰州市七里河区 · 南滨河中路',
    short: '中国联通甘肃省分公司',
    desc: '2024 年 8 月加入中国联通甘肃省分公司，回到甘肃工作，直到现在。',
    lat: 36.079083,
    lng: 103.712324,
    zoom: 15,
    current: true,
  },
];

const RAD = Math.PI / 180;

/** 两点之间的球面直线距离（公里） */
export function distanceKm(aLat: number, aLng: number, bLat: number, bLng: number) {
  const dLat = (bLat - aLat) * RAD;
  const dLng = (bLng - aLng) * RAD;
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(aLat * RAD) * Math.cos(bLat * RAD) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

/** 整段旅程的直线距离合计（公里） */
export const journeyTotalKm = journeyStops.reduce((sum, stop, i) => {
  if (i === 0) return sum;
  const prev = journeyStops[i - 1];
  return sum + distanceKm(prev.lat, prev.lng, stop.lat, stop.lng);
}, 0);

/** 去过的城市（按时间顺序去重） */
export const journeyCities = ['庄浪', '武汉', '兰州'];