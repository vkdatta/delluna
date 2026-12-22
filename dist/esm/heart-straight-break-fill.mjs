export const name="heart-straight-break-fill";
export const id="dl_f7e4ec0bedde425387b2";
export const url=new URL("../icons/symbols/ratings-favorites/heart-straight-break/heart-straight-break-fill.svg?v=fe1ff48edb61ba5305bc68dd9bc7685bc1ffead1dda38cc805a5dcf10fb5f16c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
