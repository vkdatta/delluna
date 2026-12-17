export const name="refresh-ccw";
export const id="dl_4cf5da966b94416daf9d";
export const url=new URL("../icons/arrows/swap-sync/refresh-ccw/refresh-ccw.svg?v=74195cc238be11a1fe09c4fb222ef5fe0962ef20563be2dc22278876621f7f6a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
