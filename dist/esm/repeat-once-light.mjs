export const name="repeat-once-light";
export const id="dl_0c824a84638c4d11b0ab";
export const url=new URL("../icons/media/playback-controls/repeat-once/repeat-once-light.svg?v=be4c5f48568677abf096db2a176496b56fde9952ef77750857f96b016a44f4c4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
