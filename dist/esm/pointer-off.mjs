export const name="pointer-off";
export const id="dl_43c70b0349ea40cc825f";
export const url=new URL("../icons/ui/cursors-pointers/pointer-off/pointer-off.svg?v=3dfa5f74dd4aa978d13c5bde73e45565af211cfe3a8581ec2238c9a49e6f96cb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
