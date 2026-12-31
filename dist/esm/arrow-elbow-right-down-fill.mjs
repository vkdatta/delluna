export const name="arrow-elbow-right-down-fill";
export const id="dl_4137a75894c04b3980a1";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-right-down/arrow-elbow-right-down-fill.svg?v=4e9acd120ecdba4e621086e311faae2c44cbc219c1e79dac361b5a2006cf6130",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
