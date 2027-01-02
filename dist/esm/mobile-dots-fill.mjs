export const name="mobile-dots-fill";
export const id="dl_1406e7998da7f41da575";
export const url=new URL("../icons/mobile/phone/mobile-dots/mobile-dots-fill.svg?v=b59e09fdb914383ccf8093017414bf7e5bc16e2f231e7118ab8b4269fe930fce",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
