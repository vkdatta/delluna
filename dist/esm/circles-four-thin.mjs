export const name="circles-four-thin";
export const id="dl_a5bf897835264e4fa562";
export const url=new URL("../icons/shapes/basic-shapes/circles-four/circles-four-thin.svg?v=1ae6addbdc97d248d260da23bd959b1e0d9e433a7dabdfdda21d0c74bf18945c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
