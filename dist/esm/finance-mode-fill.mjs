export const name="finance-mode-fill";
export const id="dl_eb24d5ac289dff485766";
export const url=new URL("../icons/ui/display-theme/finance-mode/finance-mode-fill.svg?v=bc8a85707af71ddfdaaa8193a94b80f51098f34f69933ea130cbfb94a2d759d4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
