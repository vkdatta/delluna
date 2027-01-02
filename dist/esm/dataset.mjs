export const name="dataset";
export const id="dl_c79a28c98f8f1e6e280d";
export const url=new URL("../icons/development/code/dataset/dataset.svg?v=26ee611c8e3f3a8362613b7eed366702f27215b00ce7a87630a6d512e0fd5850",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
