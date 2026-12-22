export const name="boat-railway";
export const id="dl_4369eacd2e5adb3b763a";
export const url=new URL("../icons/transport/air-sea/boat-railway/boat-railway.svg?v=83915ef9481d862c4e9b83866c686018514bdae5b02a6b008218019031aa0d48",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
