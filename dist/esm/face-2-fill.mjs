export const name="face-2-fill";
export const id="dl_ff65e5ca62a70780d53c";
export const url=new URL("../icons/people/faces-emotions/face-2/face-2-fill.svg?v=6dd4ca05b0e248587948807b90baf6b0ccb114ffa6f3d07dec46a7a4c302f1bb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
