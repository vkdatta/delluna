export const name="equals-bold";
export const id="dl_12d601e0726c44728950";
export const url=new URL("../icons/math/operators/equals/equals-bold.svg?v=f1256fd0da158b5a180795e9ce4c7428e7153a5a966340e42131cba560667364",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
