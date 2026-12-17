export const name="skip-back-circle-duotone";
export const id="dl_148c3b8d0a55662c5407";
export const url=new URL("../icons/media/playback-controls/skip-back-circle/skip-back-circle-duotone.svg?v=ab256226bd81c3bbd2110b0ca9713a42ab273e500223ad0886b112fdb5a08419",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
