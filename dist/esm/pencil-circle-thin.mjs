export const name="pencil-circle-thin";
export const id="dl_0f54d8b9d39d47e39e05";
export const url=new URL("../icons/drawing-design/drawing-tools/pencil-circle/pencil-circle-thin.svg?v=7defc6f0c351dbde82e25f8b472e863c38d58454a39d8fd4ffec84e43e6016d4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
