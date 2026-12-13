export const name="coat-hanger-thin";
export const id="dl_91607b75d94540b29520";
export const url=new URL("../icons/leisure/fashion/coat-hanger/coat-hanger-thin.svg?v=3976f19f83aa6f495d6d87787d71e761f500e202d0d382ddda622aabbf58fb6a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
