/**
 * Address of the YouTube player for a video. The ordinary youtube.com player, not youtube-nocookie.com:
 * without its cookies YouTube cannot recognise the visitor and often asks them to sign in to prove they
 * are not a robot. It is only loaded once the visitor presses play.
 */
export const youtubeEmbed = (id: string) => `https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1`

/** The video's own page on YouTube, for when the player cannot play it here. */
export const youtubeWatch = (id: string, short = false) => (short ? `https://www.youtube.com/shorts/${id}` : `https://www.youtube.com/watch?v=${id}`)
