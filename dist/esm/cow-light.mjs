export const name="cow-light";
export const id="dl_564c3a2ef0d04639946c";
export const url=new URL("../icons/nature/animals-insects/cow/cow-light.svg?v=cadb2a6573561d82d23c2d2bb0f9e2756aece7325f08a9c23cbdd3325601eba0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
