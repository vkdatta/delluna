export const name="draw-collage";
export const id="dl_0c8cd408232a1484178b";
export const url=new URL("../icons/drawing-design/drawing-tools/draw-collage/draw-collage.svg?v=36642359d25988a053a7d888d8feb2f8b0b92c51822ead638fdc2cef45444899",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
