export const name="number-square-seven-thin";
export const id="dl_a994456c56cc4339a433";
export const url=new URL("../icons/math/numbers/number-square-seven/number-square-seven-thin.svg?v=f54e5aaeb0ba0de153628b1f8a7ec100aa9336c5a43762339571922ac06613cd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
