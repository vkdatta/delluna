export const name="nest-cam-stand";
export const id="dl_9007a8de22bac54ccf75";
export const url=new URL("../icons/smart-home/nest-devices/nest-cam-stand/nest-cam-stand.svg?v=db25c048771c7550af05b65d6cfa0dafc441dd9c45c5836a7885a0e15858c15f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
