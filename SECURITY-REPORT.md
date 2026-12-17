# FORnSEC Website Security Review

## Scope and method

This was a static source/configuration review of the nine HTML pages, local JavaScript and CSS, consultation-form behavior, and the hosting header configuration in `_headers`. The pages and their local resources were also smoke-tested through a local HTTP server. This was not a penetration test, a dependency vulnerability scan, or a verification of the deployed production host.

## Verified controls and changes

- Added a restrictive Content Security Policy in `_headers`: scripts are same-origin only; objects and frames are blocked; base URLs are restricted; and the policy permits only the site and the currently contemplated Formspree endpoint for connections/form actions.
- Removed inline presentation styles from the HTML and removed `'unsafe-inline'` from `style-src`. No inline event-handler attributes remain.
- Configured `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, a restrictive `Permissions-Policy`, and one-year HSTS.
- Scanned local JavaScript: no `eval()`, `new Function()`, `innerHTML`, `outerHTML`, `insertAdjacentHTML`, or `document.write()` use was found.
- No externally hosted executable script tags were found. Google Fonts remains an external stylesheet/font dependency.
- All 91 links using `target="_blank"` include `noopener`.
- Added client-side bounds and allowlist validation for consultation fields. The submission handler rejects invalid/insecure endpoint configuration, omits credentials, rejects redirects, and only displays success after an HTTP-success response.
- The form has no configured submission endpoint. It does not send data and does not claim successful submission; a secure provider or backend is still required.
- Six focused Node validation checks passed, including valid input, malformed email, invalid phone characters, invalid inquiry type, overlong message, and too-short name.

## Findings and residual risks

1. **Production headers and HTTPS are unverified.** `_headers` is a static-host configuration file, but the production host and its support for this format have not been confirmed. The local Python server does not apply these headers. Verify the live response headers and configure an HTTP-to-HTTPS redirect at the host. HSTS is effective only after HTTPS is reached; it intentionally does not include subdomains.
2. **The consultation form is not connected.** Client-side validation is not a security boundary. Before accepting submissions, configure a real provider/backend and perform server-side validation, abuse/rate limiting, spam protection, and appropriate handling/retention of personal data. Do not put provider secrets in browser code.
3. **CSP allowances must match the eventual provider.** The current policy allows same-origin and Formspree connections/form actions. If another provider is selected, update and verify `connect-src` and `form-action` narrowly.
4. **External font requests remain.** Google Fonts is allowed by the CSP and introduces a third-party request/privacy and availability dependency.

No claim is made that the site is vulnerability-free or that a penetration test was performed.
