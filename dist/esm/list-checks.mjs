export const name="list-checks";
export const id="dl_b2c59e9f4c174526a318";
export const url=new URL("../icons/text-editing/lists/list-checks/list-checks.svg?v=d918a365e43386f976cda128c92e9f495493244466d837024d0b3dcd7f256000",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
