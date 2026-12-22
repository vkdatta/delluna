export const name="1x-mobiledata";
export const id="dl_cee830c96c3eb5b70ba2";
export const url=new URL("../icons/mobile/cellular-signal/1x-mobiledata/1x-mobiledata.svg?v=3b47d70ca5f32cc749a12a9419aa3bd250f2bf4b6acd0b9782a6365f48c019e5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
