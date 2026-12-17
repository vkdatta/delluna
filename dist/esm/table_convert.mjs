export const name="table_convert";
export const id="dl_8fb93a38398815a70d15";
export const url=new URL("../icons/text-editing/tables/table_convert/table_convert.svg?v=1ee061924a00e8fc62166bfab7df676cb94bae8eb954f315e25aaa7fcd6992c2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
