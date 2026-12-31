export const name="cell-signal-medium-thin";
export const id="dl_99f83bc9137042f1aa65";
export const url=new URL("../icons/mobile/cellular-signal/cell-signal-medium/cell-signal-medium-thin.svg?v=2c8cd241efdf8ebcc1920eed1282f66dc22d08cb36200ee1294f05c0df750354",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
