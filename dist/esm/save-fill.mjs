export const name="save-fill";
export const id="dl_6296957c63028eff124f";
export const url=new URL("../icons/files-storage/transfer-archive/save/save-fill.svg?v=0051c8ca2666ca3bb4762f3ecfc3776491df50561cfd2feed308a0bd22a264cf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
