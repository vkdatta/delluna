export const name="list-chevrons-down-up-bold";
export const id="dl_30cdd06e022344cbb058";
export const url=new URL("../icons/delluna-chevrons-6-weights/list-chevrons-down-up/list-chevrons-down-up-bold.svg?v=0fa8fb28356b8ebe8ce3a7e2e54b575d46e2376fd330022b4dfcb433cef5f992",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
