export const name="domino-mask-fill";
export const id="dl_5777280c4cf13df2b1a3";
export const url=new URL("../icons/health-medical/medical-care/domino-mask/domino-mask-fill.svg?v=eee5c0b3a16ce7d7c9a784e71c273d04c7bb988f794c3eb1af28d515af6799f7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
