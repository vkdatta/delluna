export const name="hand-eye";
export const id="dl_30b16a52e93b4a68a43c";
export const url=new URL("../icons/people/hands-gestures/hand-eye/hand-eye.svg?v=7aa378b15e3dfb72e673dd2a26358ab43130772f4188265abe1491882e52c735",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
