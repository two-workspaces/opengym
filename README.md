# Deploy and Host openGym on Railway

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/opengym-tracker?referralCode=sLjDXb&utm_medium=integration&utm_source=button&utm_campaign=opengym-tracker)

[openGym](https://github.com/DuarteSantos8/openGym) is a self-hosted workout tracker for planning gym routines, recording sets and following strength and body weight over time.

## About Hosting openGym

Open the openGym web domain, choose password sign-in and use `admin` with the generated `ADMIN_PASSWORD` from the **API** service. Change the password in Settings after signing in. The variable seeds the first account only.

Create invite codes in the admin dashboard for additional profiles. Open registration and guest mode are disabled. The owner exists before the API accepts traffic. For a custom domain set `RP_ID` on API to the hostname and `ORIGIN` to its HTTPS origin without a trailing slash. Keep a working password when switching domains because passkeys belong to the old hostname.

## Common Use Cases

- Track a personal training plan
- Log sets and compare progress
- Invite a training partner to keep a separate profile

## Dependencies for openGym Hosting

The official openGym 1.4.7 web image serves the public site. The private API uses the matching default image without the optional AI Coach runtime. Both services use memory.

### Deployment Dependencies

- [Upstream source and documentation](https://github.com/DuarteSantos8/openGym)
- [Railway volume backups](https://docs.railway.com/volumes/backups)

### Implementation Details

Keep one API replica. Back up the entire API volume at `/data`, including profiles, session secrets, workout records and uploads. Check `/api/health` for storage readiness and setup notices. Correct invalid API variables and redeploy.

openGym is AGPL-3.0. Exercise images and animations are licensed to openGym only. The template runs the original web image. Do not copy or reuse its media. See the [upstream notices](https://github.com/DuarteSantos8/openGym/blob/v1.4.7/NOTICE.md).

## Why Deploy openGym on Railway?

Railway supplies an HTTPS origin for passkeys and routes the web service to a private API. Your training history stays on the volume when either service is replaced.

This is an independent community template. The wrapper is MIT licensed. The upstream software retains its own licence.
