export const name="arrows-out-line-horizontal";
export const id="dl_b6c14577a23c415fb505";
export const url=new URL("../icons/arrows/swap-sync/arrows-out-line-horizontal/arrows-out-line-horizontal.svg?v=1c952ab7336e60c82fd60a6d3b635b7f40007fa7e3fe91aae49e1cf2485bf6cf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
