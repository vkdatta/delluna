export const name="check-square-offset-light";
export const id="dl_df9195e087e6489cae9f";
export const url=new URL("../icons/ui/selection-controls/check-square-offset/check-square-offset-light.svg?v=49a4aa5692e1d80004b8b2041668532913f7456c2da0db2c4edb4ac46d90e2b5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
