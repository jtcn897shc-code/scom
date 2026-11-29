// Source: tab 10 "SCOM International Testimonies & Major Events" (owners: Micah Hernandez & Michelle Naynes).
// Only the Vancouver story is drawn from the manual itself. Other regions await their submissions.

export const testimoniesOwner = "Micah Hernandez & Michelle Naynes";

export type Region = {
  id: string;
  name: string;
  coordinator: string | null;
  lat: number;
  lng: number;
  accent: "green" | "pink" | "orange" | "yellow" | "blue";
  status: "active" | "confirm";
};

export const regions: Region[] = [
  { id: "ph", name: "Philippines", coordinator: "Ptr. Jade", lat: 14.6, lng: 121.0, accent: "yellow", status: "active" },
  { id: "ca", name: "Canada (WCO / ECO)", coordinator: "Ptr. Josh Palisoc", lat: 49.25, lng: -123.1, accent: "pink", status: "active" },
  { id: "eu", name: "Europe", coordinator: "Ptr. Israel", lat: 48.8, lng: 9.2, accent: "blue", status: "active" },
  { id: "us", name: "USA", coordinator: null, lat: 37.7, lng: -97.0, accent: "orange", status: "confirm" },
  { id: "asia", name: "Asia", coordinator: null, lat: 25.0, lng: 105.0, accent: "green", status: "confirm" },
  { id: "au", name: "Australia", coordinator: null, lat: -33.8, lng: 151.2, accent: "green", status: "confirm" },
];

export type Testimony = {
  region: string;
  title: string;
  started: string;
  roadblocks: string;
  victories: string;
  pending?: boolean;
};

export const testimonies: Testimony[] = [
  {
    region: "ca",
    title: "John Oliver Secondary, Vancouver",
    started: "In 2014, students gathered on the school's gravel field for food, fellowship and hearing the Word of God — the first SCOM outside the Philippines.",
    roadblocks: "Rain or shine, outdoors, with no official status at first.",
    victories: "Students kept bringing friends. After much prayer and fasting, SCOM was recognized as an official school club — the first ever outside the Philippines.",
  },
  { region: "ph", title: "Awaiting the Philippines testimony", started: "", roadblocks: "", victories: "", pending: true },
  { region: "eu", title: "Awaiting the Europe testimony", started: "", roadblocks: "", victories: "", pending: true },
];

export const submissionGuide = {
  max: "Max 1 paragraph",
  include: ["How did it start?", "What were the roadblocks faced?", "Victories & breakthroughs"],
};

export const majorEvents = [
  { name: "Crusades", body: "Campus-wide gatherings where the gospel is preached boldly and students respond to the altar call." },
  { name: "Jericho Walks", body: "Prayer walks around campuses, claiming schools for the Lord before and during every SCOM season." },
  { name: "SCOM Explosions", body: "Multi-school rallies where SCOMs from a whole city come together in one place." },
  { name: "Grace Day", body: "A day set apart to celebrate God's grace with students, families and the church." },
];
