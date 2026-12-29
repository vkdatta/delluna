export const name="airline-seat-legroom-reduced-fill";
export const id="dl_b03bf518e5ab56e36841";
export const url=new URL("../icons/icons/airline-seat-legroom-reduced/airline-seat-legroom-reduced-fill.svg?v=794e15a383cb8fb08f4472920006054f8fa532975b14f5beff19c15247afce8b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
