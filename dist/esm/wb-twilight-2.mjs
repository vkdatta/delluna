export const name="wb-twilight-2";
export const id="dl_e5450e84eefa22ff09ac";
export const url=new URL("../icons/media/image-editing/wb-twilight-2/wb-twilight-2.svg?v=4a2e641f7d39e48968feb54868b309c2c0fe03611f926aba4885ca1765d33566",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
