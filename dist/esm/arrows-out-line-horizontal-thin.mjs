export const name="arrows-out-line-horizontal-thin";
export const id="dl_0bfd9a2a5d6148a09ccd";
export const url=new URL("../icons/arrows/swap-sync/arrows-out-line-horizontal/arrows-out-line-horizontal-thin.svg?v=e4102ad9fd24a6db8020d81550f076d649f6f537c36349e1c77123d06f237a02",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
