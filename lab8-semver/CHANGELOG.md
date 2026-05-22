# Changelog

## [2.0.0] — $(date +%Y-%m-%d)

### ⚠ BREAKING CHANGES

* **(api):** redesign authentication API
  `/auth/login` now requires JSON body instead of form data.
  **Migration:** change `Content-Type` to `application/json` in all clients.

### Features

* **(payment):** add payment gateway
* **(auth):** add OAuth2 login
* **(api):** redesign authentication API

### Bug Fixes

* **(api):** resolve null pointer on empty response
* **(cart):** correct price rounding

---

## [1.0.0] — Initial release
