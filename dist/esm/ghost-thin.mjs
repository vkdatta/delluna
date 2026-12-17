export const name="ghost-thin";
export const id="dl_9306b7daf50b4f25afcb";
export const url=new URL("../icons/files-storage/files/assets/ghost/ghost-thin.svg?v=f30541084909aaa7777edc4caec4d2f43a8c9824aa45e3be7d9f5f39b572d26b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
