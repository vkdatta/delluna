export const name="window-fill";
export const id="dl_089105413502cd82f9b0";
export const url=new URL("../icons/ui/windows-tabs/window/window-fill.svg?v=9d8a2951f659d772f96637beb4d983edc2ca69f0c9624a66e3262d689f223503",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
