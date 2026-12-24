/**
 * Every destination used on the reference page, copied verbatim from its markup.
 *
 * - The collaboration button points at the Google Form exactly as on the live site
 *   (including its `?usp=publish-editor` query string).
 * - The e-mail icon is protected by Cloudflare's e-mail obfuscation on the live site;
 *   the value below is the decoded address recovered from the
 *   `/cdn-cgi/l/email-protection#e396908691a3878c8e828a8dcd869b97` payload
 *   (XOR with the leading key byte `0xe3`).
 */
export const COLLABORATION_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdyrCyHC1es5C9C0Uwdr7fPwC-E5YlD8StOBGEZhG6ERmMFMw/viewform?usp=publish-editor";

export const LINKEDIN_URL = "https://www.linkedin.com/company/xeroxuav/";
export const GITHUB_URL = "https://github.com/XeroxUAV";
export const EMAIL_URL = "mailto:user@domain.ext";
export const CARRD_CREDITS_URL = "https://carrd.com/build?ref=auto";

/**
 * Local copies of the reference page's images (public/assets).
 *
 * Paths are intentionally relative (no leading slash) so the page resolves
 * them correctly from the domain root and from a sub-path like GitHub Pages
 * project sites (`https://<user>.github.io/<repo>/`).
 */
export const ASSETS = {
  image01: "assets/image01.jpg",
  image02: "assets/image02.png",
  image03: "assets/image03.png",
  image04: "assets/image04.jpg",
  image05: "assets/image05.jpg",
  image06: "assets/image06.jpg",
  image07: "assets/image07.jpg",
  image11: "assets/image11.jpg",
} as const;
