export const name="face-mask-light";
export const id="dl_7e0b2faff77a42799f01";
export const url=new URL("../icons/people/faces-emotions/face-mask/face-mask-light.svg?v=a4adb29e5aec1e4ab6a98dc3bbc8020a8b53879ba3d0c063ef75bfa3d17deac7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
