export const name="accessibility";
export const id="dl_192da4b48e5c468dbfa3";
export const url=new URL("../icons/icons/accessibility/accessibility.svg?v=db22948c09f97166db16e1901e597c57f3d5ddecd0e401cfb313fb1c0104d5fc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
