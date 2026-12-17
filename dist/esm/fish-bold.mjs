export const name="fish-bold";
export const id="dl_418b4ef4ff6846ecb5a5";
export const url=new URL("../icons/nature/animals-insects/fish/fish-bold.svg?v=6e084bdd38d545d90c3ea48ec3fcf7972da6178e4955522d898d6f86bac22a3d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
