export const name="filter_vintage";
export const id="dl_296f55657decf5c72afd";
export const url=new URL("../icons/media/image-editing/filter_vintage/filter_vintage.svg?v=de0f6e398c4146e994c2928d9e285fe5eb70a313e4bf4205771f3535cc44b6b4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
