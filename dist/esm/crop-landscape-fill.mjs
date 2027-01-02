export const name="crop-landscape-fill";
export const id="dl_6722026c57cc20d8a66e";
export const url=new URL("../icons/media/image-editing/crop-landscape/crop-landscape-fill.svg?v=87f6ea7de4c5c898438253defdd2b69f6a12c2ff6810562c7a322b6731966159",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
