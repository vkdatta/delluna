export const name="split-scene-down";
export const id="dl_9b34a1e3d85627f9d1d4";
export const url=new URL("../icons/ui/layout-panels/split-scene-down/split-scene-down.svg?v=def79df8926940602cb171d949ca096ed0d52a3be426e1859e065d214896b07e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
