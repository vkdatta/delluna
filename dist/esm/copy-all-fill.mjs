export const name="copy-all-fill";
export const id="dl_01d9de9aeebb130187b3";
export const url=new URL("../icons/ui/actions/copy-all/copy-all-fill.svg?v=8af2719e94ebc44194217a07492b99ee3cf1e1eaa2e7ff74ad085c29326aa366",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
