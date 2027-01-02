export const name="blanket-fill";
export const id="dl_29cb4886b666de245ef3";
export const url=new URL("../icons/smart-home/doors-windows-furniture/blanket/blanket-fill.svg?v=ac9b3ff60f1f3078b8b1a58f124109aef065463d232c3fe02772464e561e2514",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
