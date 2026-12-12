/**
 * Host half of dsh-mobile-composer: nothing to do.
 *
 * The whole plugin is one stylesheet, injected by the client half into
 * `<head>`. This entry exists because a bundle row needs a host module.
 */

/** Plugin id; cordis.patch.yml carries the same id. */
export const name = 'mobile-composer';

/** @param {import('@deepseek-ai/cordis').Context} _ctx */
export function apply(_ctx) {}
