export const name="arrows_left_right_circle-fill";
export const id="dl_16d83f3e204f713c4139";
export const url=new URL("../icons/arrows/swap-sync/arrows_left_right_circle/arrows_left_right_circle-fill.svg?v=9040eba1f89ef50dd53662a7b2b90433d883ce060ef31d048d000727282d2802",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
