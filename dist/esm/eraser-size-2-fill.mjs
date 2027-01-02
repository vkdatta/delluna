export const name="eraser-size-2-fill";
export const id="dl_21d299a180edf2276cc9";
export const url=new URL("../icons/drawing-design/drawing-tools/eraser-size-2/eraser-size-2-fill.svg?v=ca183000d113c6a9ae681ed7fd23ee4cf713003fa2648386fb2a356ad2206443",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
