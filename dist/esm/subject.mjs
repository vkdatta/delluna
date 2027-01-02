export const name="subject";
export const id="dl_ac833057a89659b4c807";
export const url=new URL("../icons/text-editing/headings-fonts/subject/subject.svg?v=60e51af5d31c55d2acad172e5de922e0574d38c7041fad18dae0f11ab22fea3e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
