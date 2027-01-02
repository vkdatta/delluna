export const name="view-object-track-fill";
export const id="dl_b03cef5a030e4da3128a";
export const url=new URL("../icons/ui/layout-panels/view-object-track/view-object-track-fill.svg?v=173b8a26260bdf3e19a699eb0dfaa7c52569d58fc31623dce025a63deb7ce5f3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
