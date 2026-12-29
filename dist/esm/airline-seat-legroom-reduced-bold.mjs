export const name="airline-seat-legroom-reduced-bold";
export const id="dl_6ebe0836104d459eaf2d";
export const url=new URL("../icons/icons/airline-seat-legroom-reduced/airline-seat-legroom-reduced-bold.svg?v=c0136ba262d31c2ff339b667b5c981f675405633e42ff27050b3e677eee58835",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
