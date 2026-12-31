export const name="arrow-arc-right";
export const id="dl_e05d0a8434d442a4b62d";
export const url=new URL("../icons/arrows/straight/arrow-arc-right/arrow-arc-right.svg?v=7915dafc155dd4a09b61474a887fcbbe711655298e5fbaef0101af99045e0db1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
