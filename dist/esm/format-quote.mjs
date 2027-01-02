export const name="format-quote";
export const id="dl_31c4d8880de5c0056e62";
export const url=new URL("../icons/text-editing/formatting/format-quote/format-quote.svg?v=965d606a95149bd39be8367370a8f1a5d21006bb187b4d12ad056ff195f474c4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
