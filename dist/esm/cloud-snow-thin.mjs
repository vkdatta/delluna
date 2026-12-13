export const name="cloud-snow-thin";
export const id="dl_54c0b06faa014c738030";
export const url=new URL("../icons/nature/weather/cloud-snow/cloud-snow-thin.svg?v=8b14c181f642f7893cf5e0f1f36659f13a006610406952b75b0abc8cf1041282",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
