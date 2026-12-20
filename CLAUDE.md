# לשוחמי אין בית: instructions for whoever edits this site

A web app for a group of 5 friends (Elad, Gilad, Yahel, Benisho, Shir). The game: whoever does something crazy gets "+1" from a friend. A +1 is an **accusation** ("you're crazy"), not a compliment.

Live: https://liorelad9.github.io/Shuhami/ (GitHub Pages from the `main` branch, root folder). Every push to `main` is live within about a minute.

## Files
- `index.html`: the whole app (HTML, CSS and JS in one file, Hebrew RTL). There is no build step.
- `sw.js`: service worker (installable app and push notifications).
- `manifest.webmanifest`, icons, `group.jpg`: home-screen app.
- Every path must stay **relative** (`sw.js`, not `/sw.js`), because the site lives in a subfolder.

## Backend: Supabase (project ref `lpcvinwoivmyuyxaycpk`)
- The publishable key in `index.html` is meant to be public. **Never** put a service_role or secret key in this repo.
- Public tables (read-only for the site): `members`, `events` (the +1s), `appeals`, `appeal_votes`, `poll_votes`.
- Every write goes through SECURITY DEFINER RPCs that check the session token. They include `login`, `add_event` (needs a note of at least 2 characters), `set_note`, `delete_event`, `open_appeal`, `vote_appeal`, `vote_poll`, `save_push`, `set_nickname`, `set_avatar`, `set_pin`, and the `admin_*` functions.
- Edge function `push` sends the web-push notifications. A pg_cron job runs every hour: it closes old appeals and does the Saturday 21:00 crown push.
- The week resets on Saturday at 21:00 Israel time. The month resets on the 1st at 00:01.

## Rules from the owner (Elad)
- Every UI text is in Hebrew, masculine singular.
- No +1 without a written note (the app and the server both enforce this).
- Badges count only completed weeks: they update every Saturday at 21:00.
- The site name is "לשוחמי אין בית".
- Elad is the admin and has the final say. Don't delete or change real data (members, +1s, PINs) without his approval.

## Before pushing
- Check that the page loads without console errors and that login and +1 still work.
- Make small commits with clear messages, so any change can be reverted.
