export const name="cuboid";
export const id="dl_83790abbd2c64ce08d2a";
export const url=new URL("../icons/shapes/basic-shapes/cuboid/cuboid.svg?v=b6cd32c9729f1c8632970a06cf063c69f03ecd3fc1fa4bba7b56243b9752b96e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
