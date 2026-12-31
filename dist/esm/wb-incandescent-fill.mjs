export const name="wb-incandescent-fill";
export const id="dl_c85d95b2efb19f9f7cb8";
export const url=new URL("../icons/media/image-editing/wb-incandescent/wb-incandescent-fill.svg?v=d2c4fc4c4588342b48300857f2928230c1033e791a553e402ca60dcacf05652d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
