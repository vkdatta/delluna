export const name="pencil-line-light";
export const id="dl_67f44b9891ee4e4998f7";
export const url=new URL("../icons/drawing-design/drawing-tools/pencil-line/pencil-line-light.svg?v=ba8677e68bfbfcb3007dee59ebc93b6f767428ebfab6d64a7dd52b5c8958b3e6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
