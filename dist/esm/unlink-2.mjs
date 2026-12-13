export const name="unlink-2";
export const id="dl_ea682da779fc48fd9d6a";
export const url=new URL("../icons/communication/sharing-links/unlink-2/unlink-2.svg?v=f17c3fbd4f641218533a18024bb3b33f82b95c5e7062b54b18b1a1e794f3ae88",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
