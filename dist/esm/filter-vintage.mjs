export const name="filter-vintage";
export const id="dl_296f55657decf5c72afd";
export const url=new URL("../icons/media/image-editing/filter-vintage/filter-vintage.svg?v=2757a838caa227577dd811ba192c8798aca25b9ddbab004423c777d491ae66d2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
