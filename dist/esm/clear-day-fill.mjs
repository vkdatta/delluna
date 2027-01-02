export const name="clear-day-fill";
export const id="dl_c9da6c6e0f340b7d2e76";
export const url=new URL("../icons/nature/weather/clear-day/clear-day-fill.svg?v=cf0d7da23ef703d023b97326b893a9d72c50af6f095e19fc5503e0d07af62792",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
