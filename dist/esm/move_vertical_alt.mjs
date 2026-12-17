export const name="move_vertical_alt";
export const id="dl_29c8362d24f9e98f8c1d";
export const url=new URL("../icons/arrows/move-resize/move_vertical_alt/move_vertical_alt.svg?v=74698f1150d16459507c9091f37e35730616731c1aa4a238211c1b221ae647a9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
