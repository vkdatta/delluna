export const name="circle-half-bold";
export const id="dl_4475dff676e24e8eae8b";
export const url=new URL("../icons/shapes/basic-shapes/circle-half/circle-half-bold.svg?v=0456bd2c609948ef7da8b48ee81888aadaac2ff412234fea44d1220a26e02e22",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
