export const name="nature";
export const id="dl_d896aabfb14f23841526";
export const url=new URL("../icons/nature/plants-trees/nature/nature.svg?v=2de90d3f41d12d1615e4e01ae6a1eaf19c2fea52e48b10c3c47764a70afe36d6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
