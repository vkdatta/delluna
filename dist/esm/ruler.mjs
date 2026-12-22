export const name="ruler";
export const id="dl_f412f1d4618546a99bdf";
export const url=new URL("../icons/tools-energy/hand-tools/ruler/ruler.svg?v=d132d8998c5e4ab0212d4b154761b725f1e397335fd07c9a42a489ea7127e744",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
