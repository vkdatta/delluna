export const name="arrow-big-down-dash-duotone";
export const id="dl_49f05bde912b47c590fd";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-down-dash/arrow-big-down-dash-duotone.svg?v=e9735ab56fa8fbc715778d343301a39af6b8421cbd232dadc7f562e7441558ce",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
