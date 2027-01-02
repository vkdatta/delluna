export const name="draw";
export const id="dl_39471ef0b4e2e3d884b1";
export const url=new URL("../icons/drawing-design/drawing-tools/draw/draw.svg?v=a9db10ff135bd581cbbefa2649e340637ef04af0321d9f39da093e6bde1418bc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
