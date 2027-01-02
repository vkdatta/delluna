export const name="cow-bold";
export const id="dl_bbd597d3655b49b3a7b5";
export const url=new URL("../icons/nature/animals-insects/cow/cow-bold.svg?v=8a75d8c54e1b6d2c0587ff1f1db6f0a5eee299ac5371d1295a982fd6b592397f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
