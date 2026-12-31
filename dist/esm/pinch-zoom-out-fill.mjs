export const name="pinch-zoom-out-fill";
export const id="dl_3e9fa06d999b4800bde2";
export const url=new URL("../icons/mobile/gestures-sensors/pinch-zoom-out/pinch-zoom-out-fill.svg?v=c6e6d115ae061815b96d7d3af22c0c6648dd7b6c4b90ec25f338fba4c3e48c92",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
