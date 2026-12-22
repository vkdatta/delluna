export const name="bug-play";
export const id="dl_e95dcbc0f6ff4fca9f44";
export const url=new URL("../icons/media/playback-controls/bug-play/bug-play.svg?v=7726208891cf9948b1e1131dab7428143d633819aaf84704c0be5d7d5f4dd092",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
