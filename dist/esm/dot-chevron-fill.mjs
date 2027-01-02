export const name="dot-chevron-fill";
export const id="dl_e296fe39577b46a58f72";
export const url=new URL("../icons/delluna-arrows-chevrons/dot-chevron/dot-chevron-fill.svg?v=3b017eab0ab221bcfc2a4e97edac3ecfaa038cdfa500980568d16af195b3cd2e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
