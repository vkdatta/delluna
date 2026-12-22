export const name="planet";
export const id="dl_ba4f5ae8fc19188c474a";
export const url=new URL("../icons/nature/space-landscape-fire/planet/planet.svg?v=13ebc54dd7bef11fd9857083611c1b82666fb9e11bbc812bb892b6e053b2a680",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
