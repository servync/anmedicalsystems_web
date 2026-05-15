export type UltrasoundPathSegment = "GeneralImaging" | "WomensHealth" | "Cardiovascular";

const US_BASE = "https://samsunghealthcare.com/en/Product/UltrasoundSystem";

export function buildUltrasoundHref(pathSegment: UltrasoundPathSegment, modelPath: string): string {
  if (pathSegment === "Cardiovascular") {
    return "https://samsunghealthcare.com/en/Product/UltrasoundSystem/Cardiovascular/cVUltrasoundSystems";
  }
  return `${US_BASE}/${pathSegment}/${modelPath}`;
}

export type CatalogCardItem = {
  name: string;
  desc: string;
  img: string;
  href: string;
};

export type UltrasoundSeriesId = "v" | "hs" | "rs" | "hera" | "c";

export type UltrasoundSeries = {
  id: UltrasoundSeriesId;
  tabLabel: string;
  items: CatalogCardItem[];
};

// Descriptions dynamically assigned in catalogs

function usRow(
  pathSegment: UltrasoundPathSegment,
  modelPath: string,
  name: string,
  desc: string,
  imageName: string,
): CatalogCardItem {
  return {
    name,
    desc,
    img: imageName.startsWith("http") ? imageName : `/images/products/${imageName}`,
    href: buildUltrasoundHref(pathSegment, modelPath),
  };
}

export const ultrasoundCatalog: UltrasoundSeries[] = [
  {
    id: "v",
    tabLabel: "V Series",
    items: [
      { path: "V8", label: "V8", desc: "Explore Samsung V8 ultrasound machine for general imaging, offering advanced imaging and AI-driven features for enhanced diagnostic precision.", imgName: "v8.png" },
      { path: "V7", label: "V7", desc: "Explore Samsung V7 ultrasound machine for general imaging, designed to enhance efficiency and streamline daily imaging with comprehensive diagnostic tools.", imgName: "v7.png" },
      { path: "V6", label: "V6", desc: "Discover the Samsung V6 ultrasound machine for general imaging with advanced automation and exceptional image quality.", imgName: "v6.png" },
      { path: "V5", label: "V5", desc: "The Samsung V5 ultrasound machine delivers exceptional image quality and streamlined workflows for general imaging. Designed to support precise, efficient diagnostics across a wide range of clinical needs.", imgName: "v5.png" }
    ].map(({ path, label, desc, imgName }) =>
      usRow("GeneralImaging", path, label, desc, imgName),
    ),
  },
  {
    id: "hs",
    tabLabel: "HS Series",
    items: [
      { path: "HS60", label: "HS60", desc: "HS60 ultrasound system for women’s health delivers advanced obstetric and gynecological imaging with 3D/4D, fetal biometry, and breast assessment.", imgName: "hs60.png" },
      { path: "HS50", label: "HS50", desc: "Samsung HS50 ultrasound system for women’s health offers accurate fetal biometry and 3D/4D imaging for obstetric and gynecological care.", imgName: "hs50.png" },
      { path: "HS40", label: "HS40", desc: "Enhance women’s health exams with Samsung HS40 ultrasound, offering advanced imaging, AI tools, and efficient workflow", imgName: "hs40.png" },
      { path: "HS30", label: "HS30", desc: "Samsung HS30 ultrasound system offers versatile and efficient imaging solutions tailored for everyday womens health diagnostics.", imgName: "hs30.png" },
      { path: "HM70EVO", label: "HM70 EVO", desc: "Explore the Samsung HM70 EVO ultrasound for women’s health, delivering clear imaging, efficiency, and confidence in obstetric and gynecologic care.", imgName: "hm70evo.png" },
    ].map(({ path, label, desc, imgName }) => usRow("WomensHealth", path, label, desc, imgName)),
  },
  {
    id: "rs",
    tabLabel: "RS Series",
    items: [
      { path: "RS85PRESTIGE", label: "RS85 PRESTIGE", desc: "Discover the RS85 Prestige ultrasound system with Crystal Architecture, advanced imaging, intelligent tools, and efficient workflow solutions", imgName: "rs85prestige.png" },
      { path: "RS80EVO", label: "RS80 EVO", desc: "Discover the Samsung RS80 EVO ultrasound system for general imaging with AI-powered diagnostics and comprehensive clinical applications.", imgName: "rs80evo.png" },
      { path: "R20", label: "R20", desc: "Discover the Samsung R20 ultrasound system, providing efficient and reliable diagnostic imaging.", imgName: "r20.png" },
    ].map(({ path, label, desc, imgName }) => usRow("GeneralImaging", path, label, desc, imgName)),
  },
  {
    id: "hera",
    tabLabel: "HERA Series",
    items: [
      { path: "HERAZ10", label: "HERA Z10", desc: "Explore the new Samsung HERA Z10, delivering state-of-the-art imaging and AI features for women's health.", imgName: "heraz10.png" },
      { path: "HERAW10ELITE", label: "HERA W10 ELITE", desc: "Explore HERA W10 Elite, Samsung’s premium ultrasound system for obstetrics and gynecology with advanced imaging and AI tools.", imgName: "heraw10elite.png" },
      { path: "HERAW10", label: "HERA W10", desc: "Discover Samsung's HERA W10 ultrasound system for women’s health, offering crystal-clear imaging and advanced diagnostic tools.", imgName: "heraw10.png" },
      { path: "HERAI10", label: "HERA I10", desc: "Explore Samsung HERA I10 ultrasound system with built-in patient chair offering ergonomic design, multiple positioning, and advanced imaging", imgName: "herai10.png" },
      { path: "HERAW9", label: "HERA W9", desc: "Experience the HERA W9, Samsung’s premium ultrasound system for obstetrics and gynecology, offering clear and accurate imaging.", imgName: "heraw9.png" },
    ].map(({ path, label, desc, imgName }) =>
      usRow("WomensHealth", path, label, desc, imgName),
    ),
  },
  {
    id: "c",
    tabLabel: "C Series",
    items: [
      { path: "C8", label: "C8", desc: "Discover the C8 ultrasound system for advanced cardiovascular imaging.", imgName: "c-series.png" },
      { path: "C7", label: "C7", desc: "Explore the C7 cardiovascular ultrasound system for precise diagnostics.", imgName: "c-series.png" },
      { path: "C6", label: "C6", desc: "The C6 provides reliable and clear cardiovascular ultrasound imaging.", imgName: "c-series.png" },
      { path: "C5", label: "C5", desc: "Compact and efficient, the C5 ultrasound system is tailored for cardiovascular needs.", imgName: "c-series.png" },
    ].map(({ path, label, desc, imgName }) =>
      usRow("Cardiovascular", path, label, desc, imgName),
    ),
  },
];

export type DigitalRadiographyCategoryId = "room" | "mobile" | "retrofit";

export type DigitalRadiographySeries = {
  id: DigitalRadiographyCategoryId;
  tabLabel: string;
  items: CatalogCardItem[];
};

export const digitalRadiographyCatalog: DigitalRadiographySeries[] = [
  {
    id: "room",
    tabLabel: "Room",
    items: [
      {
        name: "GF85",
        desc: "Experience Samsung's GF85 floor-mounted X-ray machine featuring advanced technology for diagnostic confidence.",
        href: "https://samsunghealthcare.com/en/Product/DigitalRadiography/Room/GF85",
        img: `/images/products/gf85.png`,
      },
      {
        name: "GC85A VISION+",
        desc: "Experience Samsung's GC85A Vision+ ceiling-mounted X-ray machine featuring automated workflows and advanced dose optimization.",
        href: "https://samsunghealthcare.com/en/Product/DigitalRadiography/Room/GC85AVision",
        img: `/images/products/gc85.png`,
      },
    ],
  },
  {
    id: "mobile",
    tabLabel: "Mobile",
    items: [
      {
        name: "GM85 FIT",
        desc: "Discover the Samsung GM85 Fit portable X-ray machine, featuring efficient workflow, and innovative diagnostic tools.",
        href: "https://samsunghealthcare.com/en/Product/DigitalRadiography/Mobile/GM85Fit",
        img: `/images/products/gm85fit.png`,
      },
      {
        name: "GM85",
        desc: "Experience advanced digital radiography with the Samsung GM85 portable X-ray machine, featuring rapid charging for exceptional diagnostic clarity.",
        href: "https://samsunghealthcare.com/en/Product/DigitalRadiography/Mobile/GM85",
        img: `/images/products/gm85.png`,
      },
    ],
  },
  {
    id: "retrofit",
    tabLabel: "Retrofit",
    items: [
      {
        name: "GR40CW",
        desc: "Transform your CR system to DR with Samsung GR40CW retrofit solution. Experience faster image acquisition, enhanced workflow, and superior diagnostic capabilities.",
        href: "https://samsunghealthcare.com/en/Product/DigitalRadiography/Retrofit/GR40CW",
        img: `/images/products/gr40.png`,
      },
    ],
  },
];
