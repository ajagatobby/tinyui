/** Puts the saved density back before the page is drawn, so nothing jumps. In the <head>, and only in an app where people can choose. */
export const DensityScript = () => (
  <script dangerouslySetInnerHTML={{ __html: `try{var d=localStorage.getItem("density");if(/^(compact|comfortable|roomy)$/.test(d))document.documentElement.dataset.density=d}catch(e){}` }} />
);
