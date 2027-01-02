export const name="timer-play";
export const id="dl_03be1fab411332ba8003";
export const url=new URL("../icons/time/clocks-timers/timer-play/timer-play.svg?v=9830316a076deea637988e777985f816a3f647d43e19d4cc17a1946b0ce5a6bc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
