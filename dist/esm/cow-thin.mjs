export const name="cow-thin";
export const id="dl_c047f08df9ef43a2b003";
export const url=new URL("../icons/nature/animals-insects/cow/cow-thin.svg?v=5b34f05daf4fc3b24a4a83e2cec160afa40058bb58df69fce91a545d2dcb7b99",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
