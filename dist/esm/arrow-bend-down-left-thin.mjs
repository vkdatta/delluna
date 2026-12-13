export const name="arrow-bend-down-left-thin";
export const id="dl_e2a772375bd04d8092fc";
export const url=new URL("../icons/arrows/straight/arrow-bend-down-left/arrow-bend-down-left-thin.svg?v=a54ca755bb35d77d3f9374c569a5f9dbe2efaaaeccdd67f45526318677807276",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
