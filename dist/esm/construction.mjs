export const name="construction";
export const id="dl_162a671615e14ab486fd";
export const url=new URL("../icons/tools-energy/hand-tools/construction/construction.svg?v=c81bb7047489c5483bf02feacb751a1c00ef9799f353b066ab695e783d0bce8b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
