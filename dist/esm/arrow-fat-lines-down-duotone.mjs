export const name="arrow-fat-lines-down-duotone";
export const id="dl_4df2bff269b44387ab6c";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-lines-down/arrow-fat-lines-down-duotone.svg?v=604458050b63a08d1abc42aa289a54790e7599f956669f481435b0c6ef7661c2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
