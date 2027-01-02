export const name="ink-marker-fill";
export const id="dl_de12ac569444282032c8";
export const url=new URL("../icons/drawing-design/drawing-tools/ink-marker/ink-marker-fill.svg?v=6bfb637f9d8e33e33f73bb1ee78444894afe5e6e24b06709c563e3680b3702cf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
