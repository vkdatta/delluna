export const name="list-chevrons-up-down-duotone";
export const id="dl_8259c75d4f8a4b78b9db";
export const url=new URL("../icons/delluna-chevrons-6-weights/list-chevrons-up-down/list-chevrons-up-down-duotone.svg?v=271eae1da6404b6822390c1c84554680118a22dd40315871ac9b96ef911be3d0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
