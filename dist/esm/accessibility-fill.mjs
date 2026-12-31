export const name="accessibility-fill";
export const id="dl_38a3f6a50abf1f41cba5";
export const url=new URL("../icons/icons/accessibility/accessibility-fill.svg?v=bd43248c01cdd0f49345d4b91a8864e24245547a76ca024de1eaeb251cba34b2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
