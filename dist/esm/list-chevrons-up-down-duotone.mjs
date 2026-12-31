export const name="list-chevrons-up-down-duotone";
export const id="dl_8259c75d4f8a4b78b9db";
export const url=new URL("../icons/delluna-arrows-chevrons/list-chevrons-up-down/list-chevrons-up-down-duotone.svg?v=490702879d9523af4fde7937a1f610d7f8e590035403c5cfabc60a8d2ad16287",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
