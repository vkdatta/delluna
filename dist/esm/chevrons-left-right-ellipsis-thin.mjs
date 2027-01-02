export const name="chevrons-left-right-ellipsis-thin";
export const id="dl_d1e18b06e21e42d0a930";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-left-right-ellipsis/chevrons-left-right-ellipsis-thin.svg?v=6f28ec90dea6c8133afdde2c79086094b96f1541d324479f17e966eb299ae43a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
