export const name="data-object";
export const id="dl_cc542f674ea1e6046303";
export const url=new URL("../icons/development/code/data-object/data-object.svg?v=e3459c353e5a8d2c51afddd854bf73daba43fa7964eb0a55d989d55478f65152",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
