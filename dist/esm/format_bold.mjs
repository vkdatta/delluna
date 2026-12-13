export const name="format_bold";
export const id="dl_7d9a8da877397b76264d";
export const url=new URL("../icons/text-editing/formatting/format_bold/format_bold.svg?v=71508956ed217ef9ce3631e6dfeeca9eb90c4399e5ae51af05e4ab5c22405153",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
