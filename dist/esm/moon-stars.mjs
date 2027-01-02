export const name="moon-stars";
export const id="dl_1750d85bfb8344e824d6";
export const url=new URL("../icons/nature/weather/moon-stars/moon-stars.svg?v=3648e559c5b4abf3a8cdc2cec64cf70b83d57c68a383c62f8179ed6608464530",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
