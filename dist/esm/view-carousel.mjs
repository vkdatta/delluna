export const name="view-carousel";
export const id="dl_6153a2fea09ef1050065";
export const url=new URL("../icons/ui/layout-panels/view-carousel/view-carousel.svg?v=c9ab7433080faffe18131530122ca06ed3a312044dc24054a7b7d0c632a93f05",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
