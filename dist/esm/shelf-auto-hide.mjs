export const name="shelf-auto-hide";
export const id="dl_5794d32374bc3b771677";
export const url=new URL("../icons/ui/layout-panels/shelf-auto-hide/shelf-auto-hide.svg?v=65b1f99adcc641abd9fb6c21af8c80907f9612514aeb2f690c0388cebe6b19fb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
