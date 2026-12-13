export const name="number-circle-two-thin";
export const id="dl_36502450d836454a81c6";
export const url=new URL("../icons/math/numbers/number-circle-two/number-circle-two-thin.svg?v=636ae3acaf50d26191b36d399db54b89c79ae0e5214b448ccb859b69d4ade203",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
