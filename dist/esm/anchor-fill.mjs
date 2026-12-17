export const name="anchor-fill";
export const id="dl_647395575a41446d8154";
export const url=new URL("../icons/transport/air-sea/anchor/anchor-fill.svg?v=e767bd46bcc6552011359f38dd7a4172ecfd3c407c27db13d1e5ca3a6d71f450",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
