export const name="eraser-size-1";
export const id="dl_a63c6c42736402bacacc";
export const url=new URL("../icons/drawing-design/drawing-tools/eraser-size-1/eraser-size-1.svg?v=8669e00c2fc5d1e18bb87749448f6f88d782e757e9cee4862e7fe55579770dbd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
