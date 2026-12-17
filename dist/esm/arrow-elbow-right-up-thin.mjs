export const name="arrow-elbow-right-up-thin";
export const id="dl_b9970133c5064d04a376";
export const url=new URL("../icons/arrows/straight/arrow-elbow-right-up/arrow-elbow-right-up-thin.svg?v=d4b5decdcb886de4bdaa1415c6d7a7c16afe76320730d2572006069134f55681",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
