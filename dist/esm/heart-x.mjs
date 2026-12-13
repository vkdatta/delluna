export const name="heart-x";
export const id="dl_8c8e95e0b40c42de8e22";
export const url=new URL("../icons/symbols/ratings-favorites/heart-x/heart-x.svg?v=ffc8eb24ac640cdbd7ad33d41a0172273156cb56e918df7eb15b003797cb7d06",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
