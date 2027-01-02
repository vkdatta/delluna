export const name="padel-fill";
export const id="dl_b4058b60e3a843dcab1e";
export const url=new URL("../icons/leisure/sports/padel/padel-fill.svg?v=b4ddcb48cc5470f58d1a05b1cfadc3eb25327152b525c335434da7f451b7d5cf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
