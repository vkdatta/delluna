export const name="bento";
export const id="dl_5b55545235a8b177d5bf";
export const url=new URL("../icons/food-drink/food/bento/bento.svg?v=d663c8397601ad62005f2cfb70bd4f776890156bbf3c22a9e352f768afd181fc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
