export const name="auto-delete";
export const id="dl_f4cbf9add6f8d1086186";
export const url=new URL("../icons/ui/actions/auto-delete/auto-delete.svg?v=17672d184bba1e959288934d2b460445907c718a78b26b8f3a11efbbbf4b2874",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
