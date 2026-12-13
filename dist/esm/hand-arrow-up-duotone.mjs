export const name="hand-arrow-up-duotone";
export const id="dl_e863a66e1139427a9600";
export const url=new URL("../icons/people/hands-gestures/hand-arrow-up/hand-arrow-up-duotone.svg?v=7c95e41f9a769be0f25aa7604b382ce3e597bb61e23fb05bd9156ffdbb3dac60",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
