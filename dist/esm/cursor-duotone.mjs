export const name="cursor-duotone";
export const id="dl_27cc6ecff1df468ba0c3";
export const url=new URL("../icons/ui/cursors-pointers/cursor/cursor-duotone.svg?v=8338a35eab745b15595208daae7340315b3f1d92f770433214637811a19056f2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
