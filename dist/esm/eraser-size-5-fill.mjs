export const name="eraser-size-5-fill";
export const id="dl_c3cabd5aa0e540b246d8";
export const url=new URL("../icons/drawing-design/drawing-tools/eraser-size-5/eraser-size-5-fill.svg?v=e9f843908c99b28269963b6d89bf7b28fa545e9a5233f37dee3deb891fd8a283",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
