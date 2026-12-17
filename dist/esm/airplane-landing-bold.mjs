export const name="airplane-landing-bold";
export const id="dl_3c3c0b8ec93f4357b2d1";
export const url=new URL("../icons/transport/air-sea/airplane-landing/airplane-landing-bold.svg?v=9d459f8f3bcf022f0761e0b90015c8733b3f3eda38d43e1280b468b8d6594675",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
