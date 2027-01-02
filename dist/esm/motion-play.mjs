export const name="motion-play";
export const id="dl_cb2bafa9784a02517c3a";
export const url=new URL("../icons/media/playback-controls/motion-play/motion-play.svg?v=92cec649edf7390b39f14808992e1c8602c54b281062f3508d669b2b41efd1ae",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
