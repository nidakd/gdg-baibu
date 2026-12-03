/** Tema seçiminin localStorage anahtarı. */
export const THEME_KEY = "tema";

/**
 * Inline <head> betiği: kayıtlı tema seçimini sayfa çizilmeden uygular (açılışta yanıp sönmesin).
 * Seçim yoksa site sistem temasını izler.
 */
export const THEME_SCRIPT = `try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;
