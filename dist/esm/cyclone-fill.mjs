export const name="cyclone-fill";
export const id="dl_02adebba420d49ff1d18";
export const url=new URL("../icons/nature/weather/cyclone/cyclone-fill.svg?v=f14b1654f0f97d054db36c8d918456798a5531de425a814b468b6c88ab8f5c4d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
