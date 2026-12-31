export const name="chevron-last";
export const id="dl_5a08b9a6a63542cd9512";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-last/chevron-last.svg?v=e4834230e1e0c8413de43fc4e7bfb74f2dc5bdef74b29836c0651e93d1409ad8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
