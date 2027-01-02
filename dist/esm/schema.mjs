export const name="schema";
export const id="dl_9b66524126967ec7f732";
export const url=new URL("../icons/development/code/schema/schema.svg?v=7fc05adbb0d498fd1ef83ea20699feee4be6ff47ef1353a074b7a92fbe1c8718",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
