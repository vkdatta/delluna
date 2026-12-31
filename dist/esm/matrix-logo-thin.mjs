export const name="matrix-logo-thin";
export const id="dl_50f83b9c87024cd38f1d";
export const url=new URL("../icons/brands/logos/matrix-logo/matrix-logo-thin.svg?v=c601ee69d270b6bd9b21d4a2b23adb8160f5e513c1fbb0370babbd71a5d99eb6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
