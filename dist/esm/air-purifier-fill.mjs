export const name="air-purifier-fill";
export const id="dl_920d7b4593741aa5db8a";
export const url=new URL("../icons/smart-home/climate-hvac/air-purifier/air-purifier-fill.svg?v=46ff9cc6edf9ef2326fbc66536d5a17d37a87ed5bb8a0704a17bd91441e0a355",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
