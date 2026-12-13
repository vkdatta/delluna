export const name="potted-plant";
export const id="dl_71e4f1dee9864ee4be6a";
export const url=new URL("../icons/nature/plants-trees/potted-plant/potted-plant.svg?v=57907cd65b5b18ea7330e8c4ad70341fcde3d5d56bb791cf05239294f81aae19",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
