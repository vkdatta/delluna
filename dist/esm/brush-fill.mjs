export const name="brush-fill";
export const id="dl_8b7964d6a4682c97d79b";
export const url=new URL("../icons/drawing-design/drawing-tools/brush/brush-fill.svg?v=2763b65c2be3dd85ab1b28814ce5ef001c1b8844b2f8f3942bcc3f99c904cf55",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
