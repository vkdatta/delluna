export const name="error";
export const id="dl_2188cbac9ffa2e0e1819";
export const url=new URL("../icons/ui/status-alerts/error/error.svg?v=e518bcffa42f21d5e97a11877218c5139470acf9654f330a0a2ebfc0bf2d6b71",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
