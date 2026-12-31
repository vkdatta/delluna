export const name="corner-down-right";
export const id="dl_4ce79ef01d8f4b5b87a3";
export const url=new URL("../icons/arrows/turns-curves/corner-down-right/corner-down-right.svg?v=db27579eba99e749aee51a07c47ccb12af836dfe86455b16edcaaa0c89f5337a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
