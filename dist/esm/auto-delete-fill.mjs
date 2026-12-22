export const name="auto-delete-fill";
export const id="dl_17cb08bbb97b280c6b82";
export const url=new URL("../icons/ui/actions/auto-delete/auto-delete-fill.svg?v=d5504370f45317eae330c24faca63d053ef915d574692f4adfef76602cdfcdd7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
