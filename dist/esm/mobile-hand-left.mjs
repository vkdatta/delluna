export const name="mobile-hand-left";
export const id="dl_e11f4abfa33cfe937139";
export const url=new URL("../icons/mobile/phone/mobile-hand-left/mobile-hand-left.svg?v=28286471c3e2fc232975658724186c0c65efb9e1650d92214c78cd9156797299",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
