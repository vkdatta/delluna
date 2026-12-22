export const name="wb-twilight-2-fill";
export const id="dl_6d0edce46ddaabe81403";
export const url=new URL("../icons/media/image-editing/wb-twilight-2/wb-twilight-2-fill.svg?v=5677db51f091da2f0d9425d0dc8346c827781ac200b0dff3748eb15eeedd75e5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
