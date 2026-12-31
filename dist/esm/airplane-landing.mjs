export const name="airplane-landing";
export const id="dl_a498e518759d4e948a9f";
export const url=new URL("../icons/transport/air-sea/airplane-landing/airplane-landing.svg?v=bc5e3c0be0709de698bef88586f09dd9be52913aebe70f6724af1078ac31bd9b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
