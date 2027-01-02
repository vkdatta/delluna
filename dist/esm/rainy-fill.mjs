export const name="rainy-fill";
export const id="dl_efe21b95e57f42170e71";
export const url=new URL("../icons/nature/weather/rainy/rainy-fill.svg?v=b2be2d72fe76b80cf2fbe893a2f19cbd98e830860c8754251f1d5f46ca714707",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
