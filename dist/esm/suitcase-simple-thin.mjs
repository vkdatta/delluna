export const name="suitcase-simple-thin";
export const id="dl_0e87ab910559904f9be2";
export const url=new URL("../icons/education-work/business-office/suitcase-simple/suitcase-simple-thin.svg?v=a8d4cc41cdf26b516003cbe533046b31e94611b5419ea72d496e0835e060e0a7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
