export const name="sports-baseball";
export const id="dl_8933e55d494f1ce3a165";
export const url=new URL("../icons/leisure/sports/sports-baseball/sports-baseball.svg?v=a58f1e47b7b7bb520f04183f2c3233b803fd773d9cf11574abe31b8f574d2f73",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
