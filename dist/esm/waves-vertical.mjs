export const name="waves-vertical";
export const id="dl_a38473c39365489e9363";
export const url=new URL("../icons/nature/space-landscape-fire/waves-vertical/waves-vertical.svg?v=c2aceee10d3f8dd1f8ea6fa2b00c50bb37b4f6b6f2e406a386348d04238a3d9d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
